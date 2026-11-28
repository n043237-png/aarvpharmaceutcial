import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address format'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  rememberMe: z.boolean().optional().default(false),
});

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Invalid email address format'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  phone: z.string().min(10, 'Valid contact number required').optional(),
  role: z.enum([
    'SUPER_ADMIN',
    'ADMIN',
    'DOCTOR',
    'INVENTORY_MANAGER',
    'CONTENT_MANAGER',
    'MARKETING_MANAGER',
    'SEO_MANAGER',
    'HR_MANAGER',
    'VIEWER',
    'CUSTOMER',
  ]).optional().default('CUSTOMER'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address format'),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(10, 'Reset token is required'),
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, 'Current password is required'),
  newPassword: z
    .string()
    .min(8, 'New password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(10, 'Valid refresh token required'),
});

export const sendOtpSchema = z.object({
  phone: z
    .string()
    .min(10, 'Valid 10-digit mobile number required')
    .max(15, 'Phone number is too long'),
});

export const verifyOtpSchema = z.object({
  phone: z
    .string()
    .min(10, 'Valid 10-digit mobile number required')
    .max(15, 'Phone number is too long'),
  otp: z.string().min(4, 'OTP must be at least 4 digits').max(6, 'OTP cannot exceed 6 digits'),
});
