import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, TokenPayload } from '../utils/jwt.js';
import { UnauthorizedError, ForbiddenError } from '../core/apiError.js';
import { securityLogger } from '../config/logger.js';
import { Role } from '@prisma/client';

export interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

export function authenticate(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
  try {
    const authHeader = req.headers.authorization;
    let token: string | undefined;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    } else if (req.cookies && req.cookies.aarv_token) {
      token = req.cookies.aarv_token;
    }

    if (!token) {
      throw new UnauthorizedError('Authentication required. No session token provided.');
    }

    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch (err: any) {
    securityLogger.warn(`Unauthorized access attempt on ${req.method} ${req.originalUrl} from IP: ${req.ip}`);
    next(new UnauthorizedError('Invalid or expired authentication session.'));
  }
}

export function authenticateOptional(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
  try {
    const authHeader = req.headers.authorization;
    let token: string | undefined;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    } else if (req.cookies && req.cookies.aarv_token) {
      token = req.cookies.aarv_token;
    }

    if (token) {
      const decoded = verifyAccessToken(token);
      req.user = decoded;
    }
  } catch {
    // Optional - silently continue
  }
  next();
}

/**
 * Enforces Role-Based Access Control
 * Super Admins and Administrators have global override access.
 */
export function requireRole(...allowedRoles: Array<Role | string>) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required.'));
    }

    const userRole = String(req.user.role);

    // SUPER_ADMIN and ADMIN have access to all administrative actions
    if (userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') {
      return next();
    }

    const hasRole = allowedRoles.some((r) => String(r) === userRole);
    if (!hasRole) {
      securityLogger.warn(`RBAC violation: User ${req.user.email} with role '${userRole}' attempted access to role-protected route: ${req.originalUrl}`);
      return next(new ForbiddenError(`Forbidden: Requires one of [${allowedRoles.join(', ')}] role.`));
    }

    next();
  };
}

/**
 * Enforces fine-grained permission checks (e.g., 'CREATE', 'EDIT', 'DELETE', 'EXPORT', 'BACKUP')
 */
export function requirePermission(...permissions: string[]) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required.'));
    }

    const userRole = String(req.user.role);
    if (userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') {
      return next();
    }

    const userPermissions = req.user.permissions || [];
    const hasAll = permissions.every((p) => userPermissions.includes(p));

    if (!hasAll) {
      securityLogger.warn(`Permission violation: User ${req.user.email} lacking permissions [${permissions.join(', ')}] on ${req.originalUrl}`);
      return next(new ForbiddenError(`Forbidden: Missing required permission(s): [${permissions.join(', ')}]`));
    }

    next();
  };
}
