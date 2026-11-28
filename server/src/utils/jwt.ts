import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { Role } from '@prisma/client';

export interface TokenPayload {
  userId: string;
  email: string;
  role: Role | string;
  permissions?: string[];
  name?: string;
}

const ACCESS_EXPIRES = '1d';
const REFRESH_EXPIRES = '7d';

export async function hashPassword(plainText: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(plainText, salt);
}

export async function comparePassword(plainText: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plainText, hash);
}

export function signAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: ACCESS_EXPIRES,
  });
}

export function signRefreshToken(payload: TokenPayload): string {
  const refreshSecret = process.env.REFRESH_TOKEN_SECRET || `${env.JWT_SECRET}_refresh`;
  return jwt.sign(payload, refreshSecret, {
    expiresIn: REFRESH_EXPIRES,
  });
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
}

export function verifyRefreshToken(token: string): TokenPayload {
  const refreshSecret = process.env.REFRESH_TOKEN_SECRET || `${env.JWT_SECRET}_refresh`;
  return jwt.verify(token, refreshSecret) as TokenPayload;
}

// Backwards compatibility aliases
export const signToken = signAccessToken;
export const verifyToken = verifyAccessToken;
