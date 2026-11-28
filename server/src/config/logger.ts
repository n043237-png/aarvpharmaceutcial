import winston from 'winston';
import path from 'path';
import fs from 'fs';
import { LOGS_ROOT } from './storage.js';

if (!fs.existsSync(LOGS_ROOT)) {
  fs.mkdirSync(LOGS_ROOT, { recursive: true });
}

const { combine, timestamp, printf, colorize, json, errors } = winston.format;

// Human readable console format
const consoleFormat = printf(({ level, message, timestamp, stack, ...meta }) => {
  const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
  return `[${timestamp}] ${level}: ${stack || message}${metaStr}`;
});

// Primary Application Logger
export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    errors({ stack: true }),
    json()
  ),
  defaultMeta: { service: 'aarv-pharmaceutical-api' },
  transports: [
    // Error log file
    new winston.transports.File({
      filename: path.join(LOGS_ROOT, 'error.log'),
      level: 'error',
      maxsize: 10 * 1024 * 1024, // 10MB
      maxFiles: 5,
    }),
    // Combined log file
    new winston.transports.File({
      filename: path.join(LOGS_ROOT, 'combined.log'),
      maxsize: 20 * 1024 * 1024, // 20MB
      maxFiles: 5,
    }),
  ],
});

// Dedicated Security & Audit Logger (Logins, Failed attempts, Account lockouts, RBAC violations)
export const securityLogger = winston.createLogger({
  level: 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    json()
  ),
  defaultMeta: { service: 'aarv-security-audit' },
  transports: [
    new winston.transports.File({
      filename: path.join(LOGS_ROOT, 'security.log'),
      maxsize: 10 * 1024 * 1024,
      maxFiles: 10,
    }),
  ],
});

// In development or testing, add colored console logging
if (process.env.NODE_ENV !== 'production') {
  logger.add(
    new winston.transports.Console({
      format: combine(
        colorize(),
        timestamp({ format: 'HH:mm:ss' }),
        consoleFormat
      ),
    })
  );
}

export default logger;
