import { Router } from 'express';
import {
  register,
  login,
  getProfile,
  logout,
  refreshToken,
  forgotPassword,
  resetPassword,
  changePassword,
  sendOtp,
  verifyOtp,
} from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { authLimiter } from '../middleware/rateLimiter.middleware.js';
import { validateRequest } from '../middleware/validation.middleware.js';
import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  refreshTokenSchema,
  sendOtpSchema,
  verifyOtpSchema,
} from '../validators/auth.validator.js';

const router = Router();

router.post('/send-otp', authLimiter, validateRequest({ body: sendOtpSchema }), sendOtp);
router.post('/verify-otp', authLimiter, validateRequest({ body: verifyOtpSchema }), verifyOtp);
router.post('/login', authLimiter, validateRequest({ body: loginSchema }), login);
router.post('/register', authLimiter, validateRequest({ body: registerSchema }), register);
router.post('/refresh-token', validateRequest({ body: refreshTokenSchema }), refreshToken);
router.post('/forgot-password', authLimiter, validateRequest({ body: forgotPasswordSchema }), forgotPassword);
router.post('/reset-password', authLimiter, validateRequest({ body: resetPasswordSchema }), resetPassword);
router.post('/change-password', authenticate, validateRequest({ body: changePasswordSchema }), changePassword);
router.get('/profile', authenticate, getProfile);
router.get('/me', authenticate, getProfile); // alias
router.post('/logout', logout);

export default router;
