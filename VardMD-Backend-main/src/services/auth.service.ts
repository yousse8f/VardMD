import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { config } from '../config/env';
import { User, UserRole } from '@prisma/client';
import { authenticator } from 'otplib';
import { logger } from '../utils/logger';
import crypto from 'crypto';
export class AuthService {

  // ==================== UTILITY SECRET RETRIEVAL ====================
  private static getSecret(secretKey: keyof typeof config.jwt): string {
    const secret = config.jwt[secretKey];
    if (typeof secret !== 'string' || !secret) {
      logger.error(`${secretKey.toUpperCase()} missing in env`);
      throw new Error(`${secretKey.toUpperCase()} is missing or invalid in environment configuration.`);
    }
    return secret;
  }

  // ==================== PASSWORD HASHING ====================
  static async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(12);  // Production: 12 rounds
    return bcrypt.hash(password, salt);
  }

  static async comparePassword(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }

  // ==================== JWT TOKENS ====================
  static generateAccessToken(user: User): string {
    const secret = AuthService.getSecret('accessSecret');
    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId
    };
    return jwt.sign(payload, secret, { expiresIn: (config.jwt.accessExpiresIn || '15m') as any });
  }

  static generateRefreshToken(userId: string): string {
    const secret = AuthService.getSecret('refreshSecret');
    return jwt.sign({ userId }, secret, { expiresIn: (config.jwt.refreshExpiresIn || '30d') as any });
  }

  static verifyAccessToken(token: string): { userId: string; email: string; role: UserRole; tenantId: string } | null {
    try {
      const secret = AuthService.getSecret('accessSecret');
      return jwt.verify(token, secret) as any;
    } catch {
      return null;
    }
  }

  static verifyRefreshToken(token: string): { userId: string } | null {
    try {
      const secret = AuthService.getSecret('refreshSecret');
      return jwt.verify(token, secret) as any;
    } catch {
      return null;
    }
  }

  // ==================== EMAIL / RESET TOKENS ====================
  static generateEmailVerificationToken(userId: string): string {
    const secret = AuthService.getSecret('emailSecret');
    return jwt.sign({ userId }, secret, { expiresIn: (config.jwt.emailExpiresIn || '10m') as any });
  }

  static verifyEmailVerificationToken(token: string): { userId: string } | null {
    try {
      const secret = AuthService.getSecret('emailSecret');
      return jwt.verify(token, secret) as any;
    } catch {
      return null;
    }
  }

  static generateResetPasswordToken(userId: string): string {
    const secret = AuthService.getSecret('resetPasswordSecret');
    return jwt.sign({ userId }, secret, { expiresIn: (config.jwt.resetPasswordExpiresIn || '15m') as any });
  }

  static verifyResetPasswordToken(token: string): { userId: string } | null {
    try {
      const secret = AuthService.getSecret('resetPasswordSecret');
      return jwt.verify(token, secret) as any;
    } catch {
      return null;
    }
  }

  // ==================== MFA JWT (Optional for sessions) ====================
  static generateMFAToken(userId: string): string {
    const secret = AuthService.getSecret('mfaSecret');
    return jwt.sign({ userId }, secret, { expiresIn: (config.jwt.mfaExpiresIn || '10m') as any });
  }

  static verifyMFAToken(token: string): { userId: string } | null {
    try {
      const secret = AuthService.getSecret('mfaSecret');
      return jwt.verify(token, secret) as any;
    } catch {
      return null;
    }
  }

  // ==================== TOTP (Authenticator App) ====================
  static generateTOTPSecret(): string {
    return authenticator.generateSecret(32);  // Stronger: 32 chars
  }

  static verifyTOTPCode(secret: string, code: string): boolean {
    try {
      return authenticator.verify({ token: code, secret });
    } catch {
      return false;
    }
  }

  static generateOTPAuthURL(secret: string, email: string, issuer: string = 'VardMD'): string {
    return authenticator.keyuri(email, issuer, secret);
  }

  // Bonus: Recovery Codes (Production Feature)
  static generateRecoveryCodes(count: number = 10): string[] {
    const codes: string[] = [];
    for (let i = 0; i < count; i++) {
      codes.push(crypto.randomBytes(8).toString('hex').toUpperCase());  // Import crypto if needed
    }
    return codes;
  }
}