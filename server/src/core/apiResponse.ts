import { Response } from 'express';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export class ApiResponse {
  public static success<T>(
    res: Response,
    data: T,
    message: string = 'Operation completed successfully',
    statusCode: number = 200,
    meta?: Record<string, any>
  ): void {
    res.status(statusCode).json({
      success: true,
      statusCode,
      message,
      data,
      ...(meta ? { meta } : {}),
      timestamp: new Date().toISOString(),
    });
  }

  public static created<T>(
    res: Response,
    data: T,
    message: string = 'Resource created successfully'
  ): void {
    this.success(res, data, message, 201);
  }

  public static paginated<T>(
    res: Response,
    items: T[],
    page: number,
    limit: number,
    total: number,
    message: string = 'Data retrieved successfully'
  ): void {
    const totalPages = Math.ceil(total / limit) || 1;
    const meta: PaginationMeta = {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };

    res.status(200).json({
      success: true,
      statusCode: 200,
      message,
      count: items.length,
      data: items,
      meta,
      timestamp: new Date().toISOString(),
    });
  }

  public static error(
    res: Response,
    message: string,
    statusCode: number = 500,
    errors?: any[]
  ): void {
    res.status(statusCode).json({
      success: false,
      statusCode,
      message,
      ...(errors && errors.length ? { errors } : {}),
      timestamp: new Date().toISOString(),
    });
  }
}
