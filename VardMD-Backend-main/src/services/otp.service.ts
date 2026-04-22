// src/services/otp.service.ts
import prisma from '../config/database';
import crypto from 'crypto';

export class OTPService {
    static async generateOTP(email: string) {
        const otp = crypto.randomInt(100000, 999999).toString();

        // expire in 10 minutes
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

        // delete old OTPs
        await prisma.user.updateMany({ where: { email }, data: { otp: null, otpExpires: null } });

        // save new OTP
        await prisma.user.update({
            where: { email },
            data: { otp, otpExpires: expiresAt },
        });

        return otp;
    }

    static async verifyOTP(email: string, otp: string) {
        const record = await prisma.user.findFirst({
            where: { email, otp, otpExpires: { gt: new Date() } },
        });

        if (!record) return false;
        if (record.otpExpires && record.otpExpires < new Date()) return false;

        await prisma.user.update({
            where: { id: record.id },
            data: { isVerified: true },
        });

        await prisma.user.update({
            where: { email },
            data: { isVerified: true },
        });

        return true;
    }
}
