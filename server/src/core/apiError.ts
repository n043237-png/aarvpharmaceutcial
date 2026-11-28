export class ApiError extends Error {
  public statusCode: number;
  public errors?: any[];
  public isOperational: boolean;

  constructor(message: string, statusCode: number = 500, errors?: any[], isOperational: boolean = true) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export class BadRequestError extends ApiError {
  constructor(message: string = 'Bad request', errors?: any[]) {
    super(message, 400, errors);
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message: string = 'Authentication required. Invalid or missing session.') {
    super(message, 401);
  }
}

export class ForbiddenError extends ApiError {
  constructor(message: string = 'Access denied. Insufficient permissions for this resource.') {
    super(message, 403);
  }
}

export class NotFoundError extends ApiError {
  constructor(message: string = 'Requested resource not found.') {
    super(message, 404);
  }
}

export class ConflictError extends ApiError {
  constructor(message: string = 'Resource conflict or duplicate entry detected.') {
    super(message, 409);
  }
}

export class ValidationError extends ApiError {
  constructor(message: string = 'Validation failed for request parameters.', errors?: any[]) {
    super(message, 422, errors);
  }
}

export class TooManyRequestsError extends ApiError {
  constructor(message: string = 'Too many requests. Please slow down.') {
    super(message, 429);
  }
}

export class InternalServerError extends ApiError {
  constructor(message: string = 'An unexpected internal server error occurred.') {
    super(message, 500);
  }
}
