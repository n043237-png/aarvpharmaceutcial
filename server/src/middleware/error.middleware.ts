import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { ApiError } from '../core/apiError.js';
import { ApiResponse } from '../core/apiResponse.js';
import { logger } from '../config/logger.js';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  // 1. Zod Validation Errors
  if (err instanceof ZodError) {
    const formattedErrors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));

    logger.warn(`Validation Error on ${req.method} ${req.originalUrl}:`, {
      errors: formattedErrors,
      ip: req.ip,
    });

    ApiResponse.error(res, 'Request validation failed', 422, formattedErrors);
    return;
  }

  // 2. Custom Application Operational ApiErrors
  if (err instanceof ApiError) {
    if (err.statusCode >= 500) {
      logger.error(`Server Error (${err.statusCode}): ${err.message}`, {
        url: req.originalUrl,
        method: req.method,
        stack: err.stack,
      });
    } else {
      logger.warn(`Client Error (${err.statusCode}): ${err.message}`, {
        url: req.originalUrl,
        method: req.method,
      });
    }

    ApiResponse.error(res, err.message, err.statusCode, err.errors);
    return;
  }

  // 3. Prisma Specific Database Errors
  if (err.code === 'P2002') {
    const target = (err.meta?.target as string[])?.join(', ') || 'field';
    const msg = `Duplicate entry detected for unique constraint: ${target}`;
    logger.warn(`Prisma Unique Constraint Violation: ${msg}`, { url: req.originalUrl });
    ApiResponse.error(res, msg, 409);
    return;
  }

  if (err.code === 'P2025') {
    const msg = err.meta?.cause || 'Record to operate on does not exist';
    ApiResponse.error(res, String(msg), 404);
    return;
  }

  // 4. JSON Syntax Error
  if (err instanceof SyntaxError && 'body' in err) {
    ApiResponse.error(res, 'Invalid JSON body syntax in request', 400);
    return;
  }

  // 5. Unhandled Generic Server Exception
  logger.error(`Unhandled Exception on ${req.method} ${req.originalUrl}: ${err.message}`, {
    stack: err.stack,
  });

  const message =
    process.env.NODE_ENV === 'production'
      ? 'An unexpected internal server error occurred.'
      : err.message || 'Internal Server Error';

  ApiResponse.error(res, message, 500);
}
