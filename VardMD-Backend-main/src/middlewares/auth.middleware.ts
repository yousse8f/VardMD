import { Request, Response, NextFunction } from 'express';
import prisma from '../config/database';
import { ApiResponse } from '../utils/ApiResponse';
import { AuthService } from '../services/auth.service';
import { UserRole } from '@prisma/client';

interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  tenantId?: string;
}

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    let token = req.headers.authorization?.split(' ')[1];

    // Also check cookies
    if (!token && req.cookies?.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) {
      return res.status(401).json(
        ApiResponse.error('Authentication required. Please login.')
      );
    }

    // Verify token
    const decoded = AuthService.verifyAccessToken(token);

    if (!decoded) {
      return res.status(401).json(
        ApiResponse.error('Invalid token. Please login again.')
      );
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId }
    });

    if (!user) {
      return res.status(401).json(
        ApiResponse.error('User not found. Please login again.')
      );
    }

    if (!user.isActive) {
      return res.status(403).json(
        ApiResponse.error('Your account has been deactivated.')
      );
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof Error && error.name === 'TokenExpiredError') {
      return res.status(401).json(
        ApiResponse.error('Token expired. Please login again.')
      );
    }

    return res.status(401).json(
      ApiResponse.error('Invalid token. Please login again.')
    );
  }
};

export const authorize = (...roles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json(
        ApiResponse.error('Authentication required')
      );
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json(
        ApiResponse.error('You do not have permission to access this resource')
      );
    }

    next();
  };
};
