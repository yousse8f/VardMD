import rateLimit from 'express-rate-limit';
import { config } from '../config/env';

export const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
  // Validate trust proxy configuration
  validate: {
    trustProxy: false, // Disable the trust proxy validation warning
    xForwardedForHeader: false, // Disable x-forwarded-for validation
  },
  // Skip rate limiting in development
  skip: (req) => config.nodeEnv === 'development'
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
  message: 'Too many authentication attempts, please try again later.',
  skipSuccessfulRequests: true,
  // Validate trust proxy configuration
  validate: {
    trustProxy: false, // Disable the trust proxy validation warning
    xForwardedForHeader: false, // Disable x-forwarded-for validation
  },
  // Skip rate limiting in development
  skip: (req) => config.nodeEnv === 'development'
});
