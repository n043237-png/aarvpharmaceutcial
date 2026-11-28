import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import { logger } from '../config/logger.js';

export interface OptimizedImageResult {
  originalPath: string;
  webpPath: string;
  webpUrl: string;
  thumbnailPath: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  format: string;
  sizeBytes: number;
}

export class ImageOptimizationService {
  /**
   * Optimizes an uploaded image:
   * 1. Resizes large images to max 1920px width while preserving aspect ratio.
   * 2. Generates optimized WebP with 82% quality.
   * 3. Generates high-res thumbnail (320x320) with WebP.
   */
  public static async optimizeImage(
    filePath: string,
    category: string
  ): Promise<OptimizedImageResult | null> {
    try {
      const ext = path.extname(filePath).toLowerCase();
      const validImageExts = ['.jpg', '.jpeg', '.png', '.webp', '.tiff', '.bmp'];

      if (!validImageExts.includes(ext)) {
        // Non-raster file (e.g., PDF or document), skip image optimization
        const stat = fs.statSync(filePath);
        const filename = path.basename(filePath);
        return {
          originalPath: filePath,
          webpPath: filePath,
          webpUrl: `/uploads/${category}/${filename}`,
          thumbnailPath: '',
          thumbnailUrl: '',
          width: 0,
          height: 0,
          format: ext.replace('.', ''),
          sizeBytes: stat.size,
        };
      }

      const dir = path.dirname(filePath);
      const filenameWithoutExt = path.basename(filePath, ext);

      const webpFilename = `${filenameWithoutExt}.webp`;
      const webpPath = path.join(dir, webpFilename);

      const thumbFilename = `${filenameWithoutExt}-thumb.webp`;
      const thumbPath = path.join(dir, thumbFilename);

      // Read metadata
      const imageInstance = sharp(filePath);
      const metadata = await imageInstance.metadata();

      // 1. Generate WebP master version (max 1920px)
      await sharp(filePath)
        .resize({ width: 1920, withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toFile(webpPath);

      // 2. Generate WebP thumbnail (320x320 fit)
      await sharp(filePath)
        .resize({ width: 320, height: 320, fit: 'inside' })
        .webp({ quality: 75 })
        .toFile(thumbPath);

      const optimizedStats = fs.statSync(webpPath);

      logger.info(`Sharp Image Optimized: ${path.basename(filePath)} -> ${webpFilename} (${Math.round(optimizedStats.size / 1024)} KB)`);

      return {
        originalPath: filePath,
        webpPath,
        webpUrl: `/uploads/${category}/${webpFilename}`,
        thumbnailPath: thumbPath,
        thumbnailUrl: `/uploads/${category}/${thumbFilename}`,
        width: metadata.width || 0,
        height: metadata.height || 0,
        format: 'webp',
        sizeBytes: optimizedStats.size,
      };
    } catch (error: any) {
      logger.error(`Sharp optimization failed for ${filePath}: ${error.message}`);
      return null;
    }
  }
}
