import rateLimit from 'express-rate-limit';
import { TooManyRequestsError } from '../core/apiError.js';
import { securityLogger } from '../config/logger.js';

// General API Rate Limiter
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // Max 300 requests per IP per window
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, _res, next) => {
    securityLogger.warn(`Rate limit exceeded for IP: ${req.ip} on ${req.originalUrl}`);
    next(new TooManyRequestsError('Rate limit exceeded. Please try again after 15 minutes.'));
  },
});

// Strict Auth Brute-Force Limiter (Dedicated 5-attempt / 15-minute window for /api/v1/auth/login)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Strict maximum 5 attempts per IP per 15 minutes to prevent brute-force attacks
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    message: 'Too many authentication attempts from this IP. Please wait 15 minutes before trying again.',
  },
  handler: (req, _res, next) => {
    securityLogger.warn(`Brute force threshold exceeded (5 attempts) for IP: ${req.ip} on ${req.originalUrl}`);
    next(new TooManyRequestsError('Too many authentication attempts. Access locked for 15 minutes.'));
  },
});

// Media Upload Limiter
export const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, _res, next) => {
    next(new TooManyRequestsError('Upload rate limit reached. Please wait before uploading more files.'));
  },
});
