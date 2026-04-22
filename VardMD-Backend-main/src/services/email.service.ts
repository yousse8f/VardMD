// // src/services/email.service.ts
// import sgMail from '@sendgrid/mail';
// import dotenv from 'dotenv';
// dotenv.config();

// sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

// export class EmailService {
//     static async sendOtpEmail(to: string, otp: string) {
//         const msg = {
//             to,
//             from: process.env.SENDGRID_SENDER_EMAIL!, // your verified sender email
//             subject: 'Verify your email address',
//             html: `
//         <div style="font-family: Arial, sans-serif;">
//           <h2>Email Verification</h2>
//           <p>Your OTP code is:</p>
//           <h1 style="color: #007bff;">${otp}</h1>
//           <p>This code will expire in 10 minutes.</p>
//         </div>
//       `,
//         };

//         try {
//             await sgMail.send(msg);
//             console.log(`✅ OTP email sent to ${to}`);
//         } catch (error) {
//             console.error('❌ Error sending OTP email:', error);
//             throw new Error('Failed to send OTP email');
//         }
//     }
// }


import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { SendMailClient } from 'zeptomail';
dotenv.config();

export class EmailService {
  // =================== Email Transporter ===================
  private static transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER || "baiksceem@gmail.com",
      pass: process.env.SMTP_PASSWORD || "sniaqhssuojzcuoz",
    },
    tls: {
      rejectUnauthorized: false // Often needed for some SMTP servers in production
    }
  });

  // =================== ZeptoMail Client ===================
  private static zeptoClient = new SendMailClient({
    url: process.env.ZEPTOMAIL_URL || 'https://api.zeptomail.com/v1.1/email',
    token: process.env.ZEPTOMAIL_TOKEN || 'Zoho-enczapikey wSsVR612q0b3CPt/mzOqJLg8nVwHDlunQE4ojlem6nOtHvuX/cdolhfNBwf1GPkeRWJpHTBB9+8szUgI22Zfjdh/zwoHCiiF9mqRe1U4J3x17qnvhDzMXWxVlBSBK44OwARpnmBnFMkl+g==',
  });

  // =================== Generic Send Email Method ===================
  private static async sendEmail(to: string, subject: string, html: string) {
    const fromAddress = process.env.ZEPTOMAIL_FROM_ADDRESS || 'customersupport@vardmd.com';
    const fromName = process.env.ZEPTOMAIL_FROM_NAME || 'VardMD';

    // Try ZeptoMail first if token is present
    if (process.env.ZEPTOMAIL_TOKEN) {
      try {
        await EmailService.zeptoClient.sendMail({
          from: {
            address: fromAddress,
            name: fromName,
          },
          to: [
            {
              email_address: {
                address: to,
                name: '',
              },
            },
          ],
          subject: subject,
          htmlbody: html,
        } as any);
        console.log(`✅ Email sent to ${to} via ZeptoMail: ${subject}`);
        return;
      } catch (error: any) {
        console.error(`❌ Error sending email via ZeptoMail to ${to}:`, error?.message || error);
        // Fall through to SMTP fallback
      }
    }

    // Fallback to SMTP
    console.warn(`Falling back to SMTP for email to ${to}: ${subject}`);
    const mailOptions = {
      from: `"${fromName}" <${process.env.SMTP_USER || "baiksceem@gmail.com"}>`,
      to,
      subject: subject,
      html: html,
    };

    try {
      await EmailService.transporter.sendMail(mailOptions);
      console.log(`✅ Email sent to ${to} via SMTP fallback: ${subject}`);
    } catch (error: any) {
      console.error(`❌ Error sending email via SMTP fallback to ${to}:`, error);
      throw new Error(`Failed to send email: ${subject}`);
    }
  }

  // =================== Send OTP Email ===================
  static async sendOtpEmail(to: string, otp: string) {
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; background: #f4f4f7; padding: 20px;">
        <div style="max-width:600px; margin:auto; background:white; padding:30px; border-radius:10px;">
          <h2 style="color:#007bff;">Email Verification</h2>
          <p>Hello,</p>
          <p>Your OTP code is:</p>
          <h3 style="background:#007bff; color:white; display:inline-block; padding:10px 20px; border-radius:8px;">${otp}</h3>
          <p>This code will expire in 10 minutes.</p>
          <p>Thank you,<br>The VardMD Team</p>
          <hr style="border:none; border-top:1px solid #ddd; margin-top:30px;">
          <p style="font-size:12px; color:#777; text-align:center;">&copy; ${new Date().getFullYear()} VardMD. All rights reserved.</p>
        </div>
      </div>
    `;

    await EmailService.sendEmail(to, 'Verify Your Email Address', htmlBody);
  }

  // =================== Send MFA Verification Email ===================
  static async sendMFAEmail(to: string, verificationLink: string) {
    const html = `
      <html>
        <body style="font-family: Arial, sans-serif; background: #f4f4f7; padding: 20px;">
          <div style="max-width:600px; margin:auto; background:white; padding:30px; border-radius:10px;">
            <h2 style="color:#007bff;">Verify Multi-Factor Authentication (MFA)</h2>
            <p>Hello,</p>
            <p>You have requested to enable MFA for your account. Please click the link below to verify your email and activate MFA:</p>
            <a href="${verificationLink}" target="_blank"
              style="display:inline-block; background:#007bff; color:white; padding:12px 24px; border-radius:6px; text-decoration:none; margin-top:10px;">
              Verify My MFA
            </a>
            <p style="margin-top:20px;">If you didn’t request this, please ignore this email.</p>
            <p>Thank you,<br>The VardMD Team</p>
            <hr style="border:none; border-top:1px solid #ddd; margin-top:30px;">
            <p style="font-size:12px; color:#777; text-align:center;">&copy; ${new Date().getFullYear()} VardMD. All rights reserved.</p>
          </div>
        </body>
      </html>
    `;

    await EmailService.sendEmail(to, 'Verify Your MFA Setup', html);
  }

  // =================== Send Password Reset Email ===================
  static async sendResetPasswordEmail(to: string, resetLink: string) {
    const html = `
      <html>
        <body style="font-family: Arial, sans-serif; background: #f4f4f7; padding: 20px;">
          <div style="max-width:600px; margin:auto; background:white; padding:30px; border-radius:10px;">
            <h2 style="color:#007bff;">Reset Your Password</h2>
            <p>Hello,</p>
            <p>We received a request to reset your password. Click the button below to reset it:</p>
            <a href="${resetLink}" target="_blank"
              style="display:inline-block; background:#007bff; color:white; padding:12px 24px; border-radius:6px; text-decoration:none; margin-top:10px;">
              Reset Password
            </a>
            <p style="margin-top:20px;">If you did not request this, please ignore this email.</p>
            <p>Thank you,<br>The VardMD Team</p>
            <hr style="border:none; border-top:1px solid #ddd; margin-top:30px;">
            <p style="font-size:12px; color:#777; text-align:center;">&copy; ${new Date().getFullYear()} VardMD. All rights reserved.</p>
          </div>
        </body>
      </html>
    `;

    await EmailService.sendEmail(to, 'Reset Your Password - VardMD', html);
  }

  // =================== Send Email Verification ===================
  static async sendVerificationEmail(to: string, verificationLink: string) {
    const html = `
      <html>
        <body style="font-family: Arial, sans-serif; background: #f4f4f7; padding: 20px;">
          <div style="max-width:600px; margin:auto; background:white; padding:30px; border-radius:10px;">
            <h2 style="color:#007bff;">Verify Your Email Address</h2>
            <p>Hello,</p>
            <p>Thank you for registering with VardMD! Please confirm your email address by clicking the button below:</p>
            <a href="${verificationLink}" target="_blank"
              style="display:inline-block; background:#007bff; color:white; padding:12px 24px; border-radius:6px; text-decoration:none; margin-top:10px;">
              Verify Email
            </a>
            <p style="margin-top:20px;">If you did not create an account, you can safely ignore this email.</p>
            <p>Thank you,<br>The VardMD Team</p>
            <hr style="border:none; border-top:1px solid #ddd; margin-top:30px;">
            <p style="font-size:12px; color:#777; text-align:center;">&copy; ${new Date().getFullYear()} VardMD. All rights reserved.</p>
          </div>
        </body>
      </html>
    `;

    await EmailService.sendEmail(to, 'Verify Your Email - VardMD', html);
  }
}
