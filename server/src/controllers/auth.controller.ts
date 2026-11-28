import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service.js';
import { ApiResponse } from '../core/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email, password, rememberMe } = req.body;
    const ipAddress = req.ip || req.socket.remoteAddress;
    const userAgent = req.headers['user-agent'];

    const result = await AuthService.login(email, password, ipAddress, userAgent, rememberMe);

    // Set secure HTTP-only cookie
    res.cookie('aarv_token', result.tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: (rememberMe ? 30 : 1) * 24 * 60 * 60 * 1000,
    });

    ApiResponse.success(res, result, 'Authentication successful.');
  } catch (error) {
    next(error);
  }
}

export async function register(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = await AuthService.register(req.body);

    res.cookie('aarv_token', result.tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    ApiResponse.created(res, result, 'Registration successful. Welcome to AARV Pharmaceutical.');
  } catch (error) {
    next(error);
  }
}

export async function refreshToken(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const token = req.body.refreshToken || req.cookies?.aarv_refresh_token;
    const result = await AuthService.refreshAccessToken(token);

    ApiResponse.success(res, result, 'Access token refreshed successfully.');
  } catch (error) {
    next(error);
  }
}

export async function forgotPassword(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email } = req.body;
    const result = await AuthService.forgotPassword(email);
    ApiResponse.success(res, result, result.message);
  } catch (error) {
    next(error);
  }
}

export async function resetPassword(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { token, newPassword } = req.body;
    const result = await AuthService.resetPassword(token, newPassword);
    ApiResponse.success(res, result, result.message);
  } catch (error) {
    next(error);
  }
}

export async function changePassword(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.user!.userId;
    const { currentPassword, newPassword } = req.body;
    const result = await AuthService.changePassword(userId, currentPassword, newPassword);
    ApiResponse.success(res, result, result.message);
  } catch (error) {
    next(error);
  }
}

export async function getProfile(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    ApiResponse.success(res, req.user, 'Profile retrieved successfully.');
  } catch (error) {
    next(error);
  }
}

export async function logout(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const refreshToken = req.body.refreshToken || req.cookies?.aarv_token;
    await AuthService.logout(refreshToken);

    res.clearCookie('aarv_token');
    ApiResponse.success(res, null, 'Logged out successfully.');
  } catch (error) {
    next(error);
  }
}

export async function sendOtp(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { phone } = req.body;
    const result = await AuthService.sendOtp(phone);
    ApiResponse.success(res, result, result.message);
  } catch (error) {
    next(error);
  }
}

export async function verifyOtp(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { phone, otp } = req.body;
    const ipAddress = req.ip || req.socket.remoteAddress;
    const userAgent = req.headers['user-agent'];

    const result = await AuthService.verifyOtp(phone, otp, ipAddress, userAgent);

    res.cookie('aarv_token', result.tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    ApiResponse.success(res, result, 'Mobile verification successful. Welcome to AARV Ayurveda.');
  } catch (error) {
    next(error);
  }
}
