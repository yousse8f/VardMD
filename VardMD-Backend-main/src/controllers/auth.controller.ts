import { Request, Response } from 'express';
import prisma from '../config/database';
import { ApiResponse } from '../utils/ApiResponse';
import { logger } from '../utils/logger';
import { generateMRN } from '../utils/nigerianUtils';
import { AuthService } from '../services/auth.service';
import { UserRole, Prisma, ProviderStatus } from '@prisma/client';
import { OTPService } from '../services/otp.service';
import { EmailService } from '../services/email.service';
import jwt from 'jsonwebtoken';
import QRCode from 'qrcode';
import speakeasy from 'speakeasy';
import path from 'path';
export class AuthController {
  // Sign Up
  static async signup(req: Request, res: Response) {
    try {
      const {
        firstName,
        lastName,
        email,
        password,
        phone,
        role = 'PATIENT',
        dateOfBirth,
        sex,
        tenantId
      } = req.body;
      console.log("body", req.body)
      // ✅ 1. Check if user already exists
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res
          .status(400)
          .json(ApiResponse.error('Email already registered'));
      }

      // ✅ 2. Hash password
      const passwordHash = await AuthService.hashPassword(password);

      // ✅ 3. Get or use default tenant
      let defaultTenantId = tenantId;
      if (!defaultTenantId) {
        const tenant = await prisma.tenant.findFirst();
        if (!tenant) {
          return res.status(500).json(
            ApiResponse.error('System not initialized - no tenant found')
          );
        }
        defaultTenantId = tenant.id;
      }

      // ✅ 4. Create user within a transaction
      const result = await prisma.$transaction(async (tx) => {
        // Create base user
        const user = await tx.user.create({
          data: {
            firstName,
            lastName,
            email,
            passwordHash,
            phone,
            role: (role.toUpperCase() as UserRole) || 'PATIENT',
            tenantId: defaultTenantId,
            timezone: 'Africa/Lagos',
            language: 'en',
            isVerified: false,
            emailVerified: false
          }
        });

        // Create related records if PATIENT or MEMBER
        // Always create member record for PATIENT/MEMBER, even if dateOfBirth/sex are missing
        if (role === 'PATIENT' || role === 'MEMBER') {
          const member = await tx.member.create({
            data: {
              tenantId: user.tenantId,
              userId: user.id,
              dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
              sex: sex ? sex.toUpperCase() : null
            }
          });

          // Create patient record if dateOfBirth and sex are provided, or create with null values
          await tx.patient.create({
            data: {
              tenantId: user.tenantId,
              memberId: member.id,
              mrn: generateMRN(),
              firstName: user.firstName,
              lastName: user.lastName,
              dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
              sex: sex ? sex.toUpperCase() : null,
              email: user.email,
              phone: user.phone
            }
          });
        }

        return user;
      });

      // ✅ 5. Generate OTP
      const otp = await OTPService.generateOTP(email);

      // 🔍 Development: Log OTP to console for testing
      console.log(`\n🔐 =======================`);
      console.log(`📧 Email: ${email}`);
      console.log(`🔢 OTP Code: ${otp}`);
      console.log(`🔐 =======================\n`);

      // ✅ 6. Try to send OTP email (non-blocking)
      try {
        await EmailService.sendOtpEmail(email, otp);
        logger.info(`OTP sent to ${email}`);
      } catch (emailError: any) {
        logger.error(`Failed to send OTP email (non-blocking): ${emailError.message}`);
        // Continue anyway - user can verify later or use alternative method
      }

      // ✅ 7. Respond to client (no tokens yet — user must verify)
      return res.status(201).json(
        ApiResponse.success(
          {
            user: {
              id: result.id,
              firstName: result.firstName,
              lastName: result.lastName,
              email: result.email,
              role: result.role,
              isVerified: result.isVerified
            },
            message:
              'Account created successfully. Please verify your email using the OTP sent to your inbox.'
          },
          'Signup successful — verification required'
        )
      );
    } catch (error: any) {
      logger.error('Signup error:', error);
      return res
        .status(500)
        .json(ApiResponse.error('Failed to create account', error.message));
    }
  }

  static async verifyEmail(req: Request, res: Response) {
    try {
      const { email, otp } = req.body;

      if (!email || !otp) {
        return res.status(400).json(ApiResponse.error('Email and OTP required'));
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) return res.status(404).json(ApiResponse.error('User not found'));

      const isValid = await OTPService.verifyOTP(email, otp);
      if (!isValid) return res.status(400).json(ApiResponse.error('Invalid OTP'));

      const updatedUser = await prisma.user.update({
        where: { email },
        data: {
          isVerified: true,
          emailVerified: true,
          otp: null,
          otpExpires: null,
        },
      });


      const accessToken = AuthService.generateAccessToken(updatedUser);
      const refreshToken = AuthService.generateRefreshToken(updatedUser.id);

      await prisma.user.update({
        where: { id: updatedUser.id },
        data: { refreshToken },
      });

      return res.status(200).json(
        ApiResponse.success({
          message: 'Email verified!',
          accessToken,
          refreshToken,
          user: {
            id: updatedUser.id,
            email: updatedUser.email,
            role: updatedUser.role
          }
        })
      );
    } catch (error: any) {
      logger.error('Verify email error:', error);
      return res.status(500).json(ApiResponse.error('Failed'));
    }
  }

  // Sign In
  static async signin(req: Request, res: Response) {
    try {
      const { emailOrPhone, password, rememberMe = false } = req.body;

      // Find user by email or phone
      const user = await prisma.user.findFirst({
        where: {
          OR: [
            { email: { equals: emailOrPhone, mode: 'insensitive' } },
            { phone: { equals: emailOrPhone, mode: 'insensitive' } }
          ]
        }
      });


      if (!user) {
        return res.status(401).json(
          ApiResponse.error('Invalid credentials')
        );
      }

      // Check if account is locked
      if (user.lockedUntil && user.lockedUntil > new Date()) {
        return res.status(423).json(
          ApiResponse.error('Account temporarily locked due to multiple failed login attempts')
        );
      }

      // Verify password
      const isPasswordValid = await AuthService.comparePassword(password, user.passwordHash);

      if (!isPasswordValid) {
        // Increment failed attempts
        const failedAttempts = user.failedLoginAttempts + 1;
        const updates: any = { failedLoginAttempts: failedAttempts };

        if (failedAttempts >= 5) {
          updates.lockedUntil = new Date(Date.now() + 30 * 60 * 1000);
        }

        await prisma.user.update({
          where: { id: user.id },
          data: updates
        });

        return res.status(401).json(
          ApiResponse.error('Invalid credentials')
        );
      }

      // Generate tokens
      const accessToken = AuthService.generateAccessToken(user);
      const refreshToken = AuthService.generateRefreshToken(user.id);

      // Update user record
      await prisma.user.update({
        where: { id: user.id },
        data: {
          failedLoginAttempts: 0,
          lockedUntil: null,
          lastLoginAt: new Date(),
          lastLoginIP: req.ip || '',
          refreshToken
        }
      });

      // Set cookie durations
      const accessTokenAge = rememberMe ? 24 * 60 * 60 * 1000 : 15 * 60 * 1000;
      const refreshTokenAge = rememberMe ? 30 * 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000;

      // No CORS restrictions - allow all
      res.cookie('accessToken', accessToken, {
        httpOnly: false, // Allow client-side access
        secure: false, // Allow non-HTTPS
        sameSite: 'none', // Allow all cross-origin
        maxAge: accessTokenAge
      });

      res.cookie('refreshToken', refreshToken, {
        httpOnly: false, // Allow client-side access
        secure: false, // Allow non-HTTPS
        sameSite: 'none', // Allow all cross-origin
        maxAge: refreshTokenAge
      });

      logger.info(`User logged in: ${user.email}`);

      return res.status(200).json(
        ApiResponse.success(
          {
            user: {
              id: user.id,
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              role: user.role,
              isVerified: user.isVerified,
              profilePicture: user.profilePicture
            },
            accessToken,
            refreshToken
          },
          'Login successful'
        )
      );
    } catch (error: any) {
      logger.error('Signin error:', error);
      return res.status(500).json(
        ApiResponse.error('Login failed', error.message)
      );
    }
  }

  // Logout
  static async logout(req: Request, res: Response) {
    try {
      if (req.user) {
        await prisma.user.update({
          where: { id: req.user.id },
          data: { refreshToken: null }
        });
      }

      res.clearCookie('accessToken');
      res.clearCookie('refreshToken');

      return res.status(200).json(
        ApiResponse.success(null, 'Logged out successfully')
      );
    } catch (error: any) {
      logger.error('Logout error:', error);
      return res.status(500).json(
        ApiResponse.error('Logout failed', error.message)
      );
    }
  }

  // Get Current User
  static async getCurrentUser(req: Request, res: Response) {
    try {

      if (!req.user) {
        return res.status(401).json(
          ApiResponse.error('Not authenticated')
        );
      }

      return res.status(200).json(
        ApiResponse.success(
          {
            id: req.user.id,
            tenantId: req.user.tenantId,
            firstName: req.user.firstName,
            lastName: req.user.lastName,
            email: req.user.email,
            phone: req.user.phone,
            role: req.user.role,
            isVerified: req.user.isVerified,
            emailVerified: req.user.emailVerified,
            phoneVerified: req.user.phoneVerified,
            profilePicture: req.user.profilePicture,
            timezone: req.user.timezone,
            language: req.user.language,
            createdAt: req.user.createdAt
          },
          'User fetched successfully'
        )
      );
    } catch (error: any) {
      logger.error('Get current user error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to fetch user', error.message)
      );
    }
  }

  // Refresh Token
  static async refreshToken(req: Request, res: Response) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(401).json(
          ApiResponse.error('Refresh token required')
        );
      }

      // Verify token
      const decoded = AuthService.verifyRefreshToken(refreshToken);

      if (!decoded) {
        return res.status(401).json(
          ApiResponse.error('Invalid refresh token')
        );
      }

      // Find user
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId }
      });

      if (!user || user.refreshToken !== refreshToken) {
        return res.status(401).json(
          ApiResponse.error('Invalid refresh token')
        );
      }

      // Generate new access token
      const newAccessToken = AuthService.generateAccessToken(user);

      // No CORS restrictions - allow all
      res.cookie('accessToken', newAccessToken, {
        httpOnly: false, // Allow client-side access
        secure: false, // Allow non-HTTPS
        sameSite: 'none', // Allow all cross-origin
        maxAge: 15 * 60 * 1000
      });

      return res.status(200).json(
        ApiResponse.success(
          { accessToken: newAccessToken },
          'Token refreshed successfully'
        )
      );
    } catch (error: any) {
      logger.error('Refresh token error:', error);
      return res.status(401).json(
        ApiResponse.error('Failed to refresh token', error.message)
      );
    }
  }




  static async forgotPassword(req: Request, res: Response) {
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json(ApiResponse.error('Email is required'));

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) return res.status(404).json(ApiResponse.error('Email not registered'));

      // Generate token
      const token = AuthService.generateResetPasswordToken(user.id);
      const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;

      await EmailService.sendResetPasswordEmail(email, resetLink);
      logger.info(`Password reset link sent to ${email}`);

      return res.status(200).json(ApiResponse.success({ resetLink, message: 'Password reset link sent to email' }));
    } catch (error: any) {
      logger.error('Forgot Password error:', error);
      return res.status(500).json(ApiResponse.error('Failed to send reset link', error.message));
    }
  }
  // 2️⃣ Reset Password - verify token and update
  static async resetPassword(req: Request, res: Response) {
    try {
      const token = req.query.token as string;
      const { password, confirmPassword } = req.body;

      if (!token || !password || !confirmPassword)
        return res.status(400).json(ApiResponse.error('Token and passwords are required'));

      if (password !== confirmPassword)
        return res.status(400).json(ApiResponse.error('Passwords do not match'));

      // Verify token
      const decoded = AuthService.verifyResetPasswordToken(token);
      if (!decoded)
        return res.status(400).json(ApiResponse.error('Invalid or expired token'));

      // Update password
      const passwordHash = await AuthService.hashPassword(password);
      await prisma.user.update({
        where: { id: decoded.userId },
        data: { passwordHash, lastPasswordChange: new Date() }
      });

      return res.status(200).json(ApiResponse.success({ message: 'Password reset successfully' }));
    } catch (error: any) {
      logger.error('Reset Password error:', error);
      return res.status(500).json(ApiResponse.error('Failed to reset password', error.message));
    }
  }

  // 3️⃣ Resend Email Verification
  static async resendEmailVerification(req: Request, res: Response) {
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json(ApiResponse.error('Email is required'));

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) return res.status(404).json(ApiResponse.error('User not registered'));
      if (user.emailVerified) return res.status(400).json(ApiResponse.error('Email already verified'));

      // Generate verification token/link
      const token = AuthService.generateEmailVerificationToken(user.id);
      const verificationLink = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;

      await EmailService.sendVerificationEmail(email, verificationLink);
      logger.info(`Verification email resent to ${email}`);

      return res.status(200).json(ApiResponse.success({ verificationLink, message: 'Verification email resent' }));
    } catch (error: any) {
      logger.error('Resend Email Verification error:', error);
      return res.status(500).json(ApiResponse.error('Failed to resend email', error.message));
    }
  }

  // 4️⃣ Check if User has MFA enabled
  static async checkMFAStatus(req: Request, res: Response) {
    try {
      const { userId } = req.params;

      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, email: true, twoFactorEnabled: true },
      });

      if (!user) {
        return res
          .status(404)
          .json(ApiResponse.error('User not found. Please check the provided user ID.'));
      }

      // Construct a meaningful response for frontend
      const response = {
        userId: user.id,
        email: user.email,
        mfaEnabled: user.twoFactorEnabled,
        statusMessage: user.twoFactorEnabled
          ? 'Two-factor authentication is currently enabled for this account.'
          : 'Two-factor authentication is currently disabled. You can enable it for extra security.',
        recommendation: user.twoFactorEnabled
          ? 'No action needed. Your account is protected with MFA.'
          : 'It is recommended to enable MFA for enhanced account protection.',
      };

      return res
        .status(200)
        .json(ApiResponse.success(response, 'MFA status fetched successfully'));
    } catch (error: any) {
      logger.error('Check MFA Status error:', error);
      return res
        .status(500)
        .json(ApiResponse.error('Failed to fetch MFA status', error.message));
    }
  }




  // =================== GET USERS WITH MFA ENABLED (Paginated + Search + No Sensitive Data) ===================
  static async getMFAEnabledUsers(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, search } = req.query;

      const skip = (Number(page) - 1) * Number(limit);

      // 🧠 Build dynamic filter
      const where: any = {
        twoFactorEnabled: true,
      };

      if (search && typeof search === 'string') {
        where.OR = [
          { email: { contains: search, mode: 'insensitive' } },
          { firstName: { contains: search, mode: 'insensitive' } },
          { lastName: { contains: search, mode: 'insensitive' } },
        ];
      }

      // ⚙️ Fetch users and total count
      const [users, total] = await Promise.all([
        prisma.user.findMany({
          where,
          orderBy: { createdAt: 'desc' },
          skip,
          take: Number(limit),
        }),
        prisma.user.count({ where }),
      ]);

      if (users.length === 0) {
        return res
          .status(404)
          .json(ApiResponse.error('No users with MFA enabled were found.'));
      }

      // 🧹 Remove sensitive fields before sending response
      const sanitizedUsers = users.map(({ passwordHash, refreshToken, otp, otpExpires, ...safeUser }) => safeUser);

      // 📊 Pagination metadata
      const meta = {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      };

      // ✅ Success response
      return res
        .status(200)
        .json(ApiResponse.success(sanitizedUsers, 'MFA-enabled users fetched successfully.', meta));
    } catch (error: any) {
      logger.error('Fetch MFA Enabled Users error:', error);
      return res
        .status(500)
        .json(ApiResponse.error('Failed to fetch MFA-enabled users', error.message));
    }
  }

  static async sendMFAEmail(req: Request, res: Response) {
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json(ApiResponse.error('Email is required'));

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) return res.status(404).json(ApiResponse.error('User not found'));

      // Generate MFA token
      const token = AuthService.generateMFAToken(user.id);

      // Create verification link (frontend URL + token)
      const verificationLink = `${process.env.FRONTEND_URL}/verify-mfa-email?token=${token}`;

      // Send MFA email
      await EmailService.sendMFAEmail(user.email, verificationLink);

      return res.status(200).json(ApiResponse.success({ message: 'MFA verification email sent successfully' }));
    } catch (error: any) {
      logger.error('Send MFA Email error:', error);
      return res.status(500).json(ApiResponse.error('Failed to send MFA email', error.message));
    }
  }

  // =================== VERIFY MFA EMAIL ===================
  static async verifyMFAEmail(req: Request, res: Response) {
    try {
      const { token } = req.body;
      if (!token) return res.status(400).json(ApiResponse.error('Token is required'));

      const decoded = AuthService.verifyMFAToken(token);
      if (!decoded) return res.status(400).json(ApiResponse.error('Invalid or expired token'));

      // Enable MFA for user
      await prisma.user.update({
        where: { id: decoded.userId },
        data: { twoFactorEnabled: true }
      });

      return res.status(200).json(ApiResponse.success({ message: 'MFA email verified successfully' }));
    } catch (error: any) {
      logger.error('MFA Email Verification error:', error);
      return res.status(500).json(ApiResponse.error('Failed to verify MFA email', error.message));
    }
  }


  // =================== VERIFY EMAIL FROM LINK (Resend Verification) ===================
  static async verifyEmailFromLink(req: Request, res: Response) {
    try {
      const token = req.query.token as string;

      if (!token) {
        return res.status(400).json(ApiResponse.error('Verification token is missing'));
      }

      // Verify token
      const decoded = AuthService.verifyEmailVerificationToken(token);
      if (!decoded) {
        return res.status(400).json(ApiResponse.error('Invalid or expired link. Please request a new verification email.'));
      }

      // Find user
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId }
      });

      if (!user) {
        return res.status(404).json(ApiResponse.error('User not found'));
      }

      if (user.emailVerified) {
        return res.status(200).json(ApiResponse.success(
          { message: 'Email already verified!' },
          'Already verified'
        ));
      }

      // Mark as verified
      await prisma.user.update({
        where: { id: user.id },
        data: {
          isVerified: true,
          emailVerified: true,
        },
      });

      // Generate tokens
      const accessToken = AuthService.generateAccessToken(user);
      const refreshToken = AuthService.generateRefreshToken(user.id);

      await prisma.user.update({
        where: { id: user.id },
        data: { refreshToken }
      });

      // Success
      return res.status(200).json(
        ApiResponse.success(
          {
            message: 'Email verified successfully!',
            accessToken,
            refreshToken,
            user: {
              id: user.id,
              email: user.email,
              firstName: user.firstName,
              lastName: user.lastName,
              role: user.role
            }
          },
          'Verification complete'
        )
      );

    } catch (error: any) {
      logger.error('Verify email link error:', error);
      return res.status(500).json(ApiResponse.error('Verification failed', error.message));
    }
  }

  // static async setupAuthenticator(req: Request, res: Response) {
  //   try {
  //     if (!req.user?.id) return res.status(401).json(ApiResponse.error('Unauthorized'));

  //     const userId = req.user.id;
  //     const email = req.user.email;

  //     const user = await prisma.user.findUnique({
  //       where: { id: userId },
  //       select: { twoFactorEnabled: true }
  //     });

  //     if (!user) return res.status(404).json(ApiResponse.error('User not found'));
  //     if (user.twoFactorEnabled) return res.status(400).json(ApiResponse.error('MFA already enabled'));

  //     // 1️⃣ Generate secret & OTP Auth URL
  //     const secret = AuthService.generateTOTPSecret();
  //     const otpAuthURL = AuthService.generateOTPAuthURL(secret, email);

  //     // 2️⃣ Save secret in DB
  //     await prisma.user.update({
  //       where: { id: userId },
  //       data: { mfaSecret: secret }
  //     });

  //     // 3️⃣ Generate QR code as PNG buffer
  //     const qrCodeBuffer = await QRCode.toBuffer(otpAuthURL, {
  //       type: 'png',
  //       color: { dark: '#000000', light: '#FFFFFF' }
  //     });

  //     // 4️⃣ Set headers for PNG image
  //     res.writeHead(200, {
  //       'Content-Type': 'image/png',
  //       'Content-Length': qrCodeBuffer.length,
  //       'Content-Disposition': 'inline; filename="auth_qr.png"'
  //     });

  //     // 5️⃣ Send image buffer directly
  //     return res.end(qrCodeBuffer);

  //   } catch (error: any) {
  //     logger.error('SetupAuthenticator error:', error);
  //     return res.status(500).json(ApiResponse.error('Failed', error.message));
  //   }
  // }
  static async setupAuthenticator(req: Request, res: Response) {
    try {
      if (!req.user?.id) return res.status(401).json(ApiResponse.error('Unauthorized'));

      const userId = req.user.id;
      const email = req.user.email;

      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { twoFactorEnabled: true }
      });

      if (!user) return res.status(404).json(ApiResponse.error('User not found'));
      if (user.twoFactorEnabled) return res.status(400).json(ApiResponse.error('MFA already enabled'));

      // 1️⃣ Generate secret & OTP Auth URL
      const secret = AuthService.generateTOTPSecret();
      const otpAuthURL = AuthService.generateOTPAuthURL(secret, email);

      // 2️⃣ Save secret in DB
      await prisma.user.update({
        where: { id: userId },
        data: { mfaSecret: secret }
      });

      // 3️⃣ Generate QR code as base64 string
      const qrCodeBase64 = await QRCode.toDataURL(otpAuthURL, {
        color: { dark: '#000000', light: '#FFFFFF' },
        width: 300
      });

      // 4️⃣ Return JSON response
      return res.status(200).json(
        ApiResponse.success(
          {
            secret,
            otpAuthURL
          },
          'MFA setup initiated. Scan the QR code with your authenticator app'
        )
      );

    } catch (error: any) {
      logger.error('SetupAuthenticator error:', error);
      return res.status(500).json(ApiResponse.error('Failed', error.message));
    }
  }
  static async verifyTOTPAuthenticator(req: Request, res: Response) {
    try {
      // 1️⃣ Check if user is authenticated
      if (!req.user?.id)
        return res.status(401).json(ApiResponse.error('Unauthorized'));

      const userId = req.user.id;
      const { code } = req.body;

      // 2️⃣ Validate code
      if (!code || code.length !== 6)
        return res.status(400).json(ApiResponse.error('6-digit code required'));

      // 3️⃣ Fetch user's MFA secret from DB
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { mfaSecret: true, twoFactorEnabled: true }
      });

      if (!user?.mfaSecret)
        return res.status(400).json(ApiResponse.error('Setup MFA first'));

      if (user.twoFactorEnabled)
        return res.status(400).json(ApiResponse.error('MFA already enabled'));
      console.log('DB Secret:', user.mfaSecret);
      console.log('Code from client:', code);

      const isValid = speakeasy.totp.verify({
        secret: user.mfaSecret,
        encoding: 'base32',
        token: code,
        window: 1
      });

      console.log('Verification result:', isValid);
      if (!isValid)
        return res.status(400).json(ApiResponse.error('Invalid code'));

      // 5️⃣ Enable 2FA for user
      await prisma.user.update({
        where: { id: userId },
        data: { twoFactorEnabled: true }
      });

      // 6️⃣ Return success
      return res.status(200).json(
        ApiResponse.success({ message: 'MFA enabled successfully!' })
      );

    } catch (error: any) {
      logger.error('Verify MFA error:', error);
      return res.status(500).json(ApiResponse.error('Failed', error.message));
    }
  }



  static async updateProfile(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json(ApiResponse.error("Unauthorized"));

      const body = req.body;
      const cloudinaryUrl = (req as any).cloudinaryUrl; // ✅ get uploaded file URL

      const allowedFields = [
        "firstName",
        "lastName",
        "email",
        "phone",
        "dob",
        "gender",
        "city",
        "state",
        "country",
        "allergies",
        "conditions",
        "bloodGroup",
        "preferredLanguage",
        "communicationPreference",
        "profilePicture",
      ];

      const updateData: any = {};
      const errors: string[] = [];

      // Filter only allowed fields
      for (const field of allowedFields) {
        if (body[field] !== undefined) updateData[field] = body[field];
      }

      // ✅ Handle profile picture update
      if (cloudinaryUrl) {
        updateData.profilePicture = cloudinaryUrl;
      } else if (!("profilePicture" in body)) {
        updateData.profilePicture = null;
      }

      // Prevent role tampering
      if (body.role !== undefined) {
        return res.status(400).json(ApiResponse.error("Field 'role' cannot be updated"));
      }

      // === Validations ===
      if (updateData.email !== undefined) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(updateData.email)) errors.push("Invalid email format");
      }

      if (updateData.phone !== undefined) {
        const cleanPhone = updateData.phone.replace(/\s/g, "");
        const phoneRegex = /^\+?[0-9]{10,15}$/;
        if (!phoneRegex.test(cleanPhone)) errors.push("Invalid phone number");
        else updateData.phone = cleanPhone;
      }

      if (updateData.dob !== undefined) {
        const dobStr = updateData.dob.trim();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dobStr)) errors.push("DOB must be in YYYY-MM-DD format");
        else updateData.dob = dobStr;
      }

      if (updateData.gender !== undefined) {
        const lowered = updateData.gender.toString().toLowerCase();
        if (!["male", "female", "other"].includes(lowered))
          errors.push("Gender must be 'male', 'female', or 'other'");
        else updateData.gender = lowered;
      }

      if (updateData.bloodGroup !== undefined) {
        const valid = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
        if (!valid.includes(updateData.bloodGroup)) errors.push("Invalid blood group");
      }

      if (updateData.communicationPreference !== undefined) {
        const valid = ["email", "sms", "both"];
        if (!valid.includes(updateData.communicationPreference))
          errors.push("communicationPreference must be 'email', 'sms', or 'both'");
      }

      if (errors.length > 0) {
        return res.status(400).json(ApiResponse.error("Invalid input", errors));
      }

      if (Object.keys(updateData).length === 0) {
        return res.status(200).json(ApiResponse.success({}, "No changes to update"));
      }

      // === Check if user exists ===
      const existingUser = await prisma.user.findUnique({ where: { id: userId } });
      if (!existingUser) {
        return res.status(404).json(ApiResponse.error("User not found"));
      }

      // === Uniqueness checks ===
      if (updateData.email && updateData.email !== existingUser.email) {
        const emailExists = await prisma.user.findFirst({
          where: { email: updateData.email, id: { not: userId } },
        });
        if (emailExists) {
          return res.status(409).json(ApiResponse.error("Email already in use"));
        }
      }

      if (updateData.phone && updateData.phone !== existingUser.phone) {
        const phoneExists = await prisma.user.findFirst({
          where: { phone: updateData.phone, id: { not: userId } },
        });
        if (phoneExists) {
          return res.status(409).json(ApiResponse.error("Phone already in use"));
        }
      }

      // === Final update ===
      const safeData: Prisma.UserUpdateInput = {
        ...updateData,
        updatedAt: new Date(),
      };

      const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: safeData,
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          dob: true,
          gender: true,
          city: true,
          state: true,
          country: true,
          allergies: true,
          conditions: true,
          bloodGroup: true,
          preferredLanguage: true,
          communicationPreference: true,
          role: true,
          isActive: true,
          isVerified: true,
          profilePicture: true,
          timezone: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      // === Update member and patient records if user is PATIENT or MEMBER ===
      if (existingUser.role === 'PATIENT' || existingUser.role === 'MEMBER') {
        try {
          // Find or create member record
          let member = await prisma.member.findUnique({
            where: { userId },
            include: { patient: true }
          });

          if (!member) {
            // Create member if it doesn't exist (for existing users who signed up before the fix)
            member = await prisma.member.create({
              data: {
                tenantId: existingUser.tenantId,
                userId: userId,
                dateOfBirth: updateData.dob ? new Date(updateData.dob) : null,
                sex: updateData.gender ? (updateData.gender.toUpperCase() as any) : null,
                city: updateData.city || null,
                state: updateData.state || null,
                country: updateData.country || 'Nigeria',
              },
              include: { patient: true }
            });
          } else {
            // Update existing member
            const memberUpdateData: any = {};
            if (updateData.dob !== undefined) {
              memberUpdateData.dateOfBirth = updateData.dob ? new Date(updateData.dob) : null;
            }
            if (updateData.gender !== undefined) {
              memberUpdateData.sex = updateData.gender ? (updateData.gender.toUpperCase() as any) : null;
            }
            if (updateData.city !== undefined) memberUpdateData.city = updateData.city;
            if (updateData.state !== undefined) memberUpdateData.state = updateData.state;
            if (updateData.country !== undefined) memberUpdateData.country = updateData.country;

            if (Object.keys(memberUpdateData).length > 0) {
              member = await prisma.member.update({
                where: { id: member.id },
                data: memberUpdateData,
                include: { patient: true }
              });
            }
          }

          // Update or create patient record
          if (member.patient) {
            const patientUpdateData: any = {};
            if (updateData.dob !== undefined) {
              patientUpdateData.dateOfBirth = updateData.dob ? new Date(updateData.dob) : null;
            }
            if (updateData.gender !== undefined) {
              patientUpdateData.sex = updateData.gender ? (updateData.gender.toUpperCase() as any) : null;
            }
            if (updateData.city !== undefined) patientUpdateData.city = updateData.city;
            if (updateData.state !== undefined) patientUpdateData.state = updateData.state;
            if (updateData.country !== undefined) patientUpdateData.country = updateData.country;
            if (updateData.allergies !== undefined) patientUpdateData.allergies = updateData.allergies;
            if (updateData.bloodGroup !== undefined) patientUpdateData.bloodGroup = updateData.bloodGroup;
            if (updateData.email !== undefined) patientUpdateData.email = updateData.email;
            if (updateData.phone !== undefined) patientUpdateData.phone = updateData.phone;

            if (Object.keys(patientUpdateData).length > 0) {
              await prisma.patient.update({
                where: { id: member.patient.id },
                data: patientUpdateData
              });
            }
          } else {
            // Create patient if it doesn't exist
            await prisma.patient.create({
              data: {
                tenantId: existingUser.tenantId,
                memberId: member.id,
                mrn: generateMRN(),
                firstName: updatedUser.firstName,
                lastName: updatedUser.lastName,
                dateOfBirth: updateData.dob ? new Date(updateData.dob) : null,
                sex: updateData.gender ? (updateData.gender.toUpperCase() as any) : null,
                email: updatedUser.email,
                phone: updatedUser.phone,
                city: updateData.city || null,
                state: updateData.state || null,
                country: updateData.country || 'Nigeria',
                allergies: updateData.allergies || null,
                bloodGroup: updateData.bloodGroup || null,
              }
            });
          }
        } catch (memberError: any) {
          // Log error but don't fail the user update
          logger.error(`Failed to update member/patient records: ${memberError.message}`);
        }
      }

      // === Update provider records if user is PROVIDER ===
      if (existingUser.role === 'PROVIDER') {
        try {
          // Map frontend field names to backend field names
          const providerData: any = {};
          
          // Map providerType to profession
          if (body.providerType !== undefined) {
            providerData.profession = body.providerType;
          }
          
          // Map specialty to specialties
          if (body.specialty !== undefined) {
            providerData.specialties = body.specialty;
          }
          
          // Map licenseNumber to licenseNo
          if (body.licenseNumber !== undefined) {
            providerData.licenseNo = body.licenseNumber;
          }
          
          // Handle yearsOfExperience -> yearsExperience
          if (body.yearsOfExperience !== undefined) {
            const yearsExp = body.yearsOfExperience;
            if (yearsExp !== null && yearsExp !== '' && !isNaN(Number(yearsExp)) && Number(yearsExp) >= 0) {
              providerData.yearsExperience = parseInt(String(yearsExp), 10);
            } else if (yearsExp === null || yearsExp === '') {
              providerData.yearsExperience = null;
            }
          }
          
          // Handle bio
          if (body.bio !== undefined) {
            providerData.bio = body.bio || null;
          }

          // Check if provider already exists
          const existingProvider = await prisma.careProvider.findFirst({
            where: { userId }
          });

          if (existingProvider) {
            // Update existing provider
            if (Object.keys(providerData).length > 0) {
              await prisma.careProvider.update({
                where: { id: existingProvider.id },
                data: providerData
              });
            }
          } else {
            // Create new provider if it doesn't exist
            const createData: any = {
              tenant: { connect: { id: existingUser.tenantId } },
              user: { connect: { id: userId } },
              profession: providerData.profession || 'Doctor',
              specialties: providerData.specialties || null,
              licenseNo: providerData.licenseNo || null,
              licenseCountry: null,
              yearsExperience: providerData.yearsExperience !== undefined 
                ? providerData.yearsExperience 
                : null,
              status: ProviderStatus.APPLIED,
              bio: providerData.bio || null,
              rating: 0
            };

            await prisma.careProvider.create({
              data: createData
            });
          }
        } catch (providerError: any) {
          // Log error but don't fail the user update
          logger.error(`Failed to update provider records: ${providerError.message}`);
        }
      }

      logger.info(`User profile updated: ${updatedUser.id}`);

      return res
        .status(200)
        .json(ApiResponse.success(updatedUser, "Profile updated successfully"));
    } catch (error: any) {
      logger.error("Update profile error:", error);
      return res.status(500).json(ApiResponse.error("Failed to update profile", error.message));
    }
  }
}


