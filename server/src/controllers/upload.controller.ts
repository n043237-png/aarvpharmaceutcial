import { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import { prisma } from '../config/db.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';
import { UPLOAD_ROOT } from '../config/storage.js';
import { ImageOptimizationService } from '../services/imageOptimization.service.js';
import { ApiResponse } from '../core/apiResponse.js';
import { BadRequestError, NotFoundError } from '../core/apiError.js';
import { logger } from '../config/logger.js';

let localFilesStore: Array<any> = [];

export async function uploadSingleFile(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.file) {
      throw new BadRequestError('No file provided in form-data payload.');
    }

    const category = (req.body.category as string) || 'products';
    const filePath = req.file.path;
    const originalName = req.file.originalname;

    // Run Sharp image optimization for images (WebP conversion + thumbnail)
    const optResult = await ImageOptimizationService.optimizeImage(filePath, category);

    const filename = optResult && optResult.format === 'webp'
      ? path.basename(optResult.webpPath)
      : req.file.filename;

    const relativeUrl = optResult ? optResult.webpUrl : `/uploads/${category}/${req.file.filename}`;
    const thumbnailUrl = optResult?.thumbnailUrl || null;
    const finalSize = optResult ? optResult.sizeBytes : req.file.size;

    const filePayload = {
      filename,
      originalName,
      mimeType: optResult && optResult.format === 'webp' ? 'image/webp' : req.file.mimetype,
      size: finalSize,
      path: optResult?.webpPath || filePath,
      url: relativeUrl,
      thumbnailUrl,
      category,
      storage: 'local_disk',
    };

    try {
      const record = await prisma.uploadedFile.create({
        data: {
          ...filePayload,
          uploaderId: req.user?.userId || null,
        },
      });
      ApiResponse.created(res, { ...filePayload, id: record.id }, 'File processed and saved to local storage.');
      return;
    } catch (e) {
      // In-memory fallback
      const localRecord = { id: `file-${Date.now()}`, ...filePayload, createdAt: new Date() };
      localFilesStore.unshift(localRecord);
      ApiResponse.created(res, localRecord, 'File stored on local disk (Offline Store).');
    }
  } catch (error) {
    next(error);
  }
}

export async function uploadMultipleFiles(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
      throw new BadRequestError('No files uploaded.');
    }

    const category = (req.body.category as string) || 'products';
    const results = [];

    for (const f of files) {
      const optResult = await ImageOptimizationService.optimizeImage(f.path, category);
      const filename = optResult && optResult.format === 'webp'
        ? path.basename(optResult.webpPath)
        : f.filename;

      const item = {
        id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        filename,
        originalName: f.originalname,
        mimeType: optResult && optResult.format === 'webp' ? 'image/webp' : f.mimetype,
        size: optResult ? optResult.sizeBytes : f.size,
        url: optResult ? optResult.webpUrl : `/uploads/${category}/${f.filename}`,
        thumbnailUrl: optResult?.thumbnailUrl || null,
        category,
        storage: 'local_disk',
      };
      localFilesStore.unshift(item);
      results.push(item);
    }

    ApiResponse.created(res, results, `${results.length} files optimized and saved locally.`);
  } catch (error) {
    next(error);
  }
}

export async function listFiles(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { category } = req.query;

    try {
      const where: any = {};
      if (category) where.category = String(category);
      const files = await prisma.uploadedFile.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take: 50,
      });
      if (files.length > 0) {
        ApiResponse.success(res, files, 'Files retrieved from database');
        return;
      }
    } catch (e) {}

    let filtered = [...localFilesStore];
    if (category) filtered = filtered.filter((f) => f.category === category);
    ApiResponse.success(res, filtered, 'Files retrieved from local store');
  } catch (error) {
    next(error);
  }
}

export async function deleteFile(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;

    try {
      const file = await prisma.uploadedFile.findUnique({ where: { id } });
      if (file && fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
      await prisma.uploadedFile.delete({ where: { id } });
    } catch (e) {
      localFilesStore = localFilesStore.filter((f) => f.id !== id);
    }

    ApiResponse.success(res, null, 'File removed from local disk.');
  } catch (error) {
    next(error);
  }
}
