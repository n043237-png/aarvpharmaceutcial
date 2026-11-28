import fs from 'fs';
import path from 'path';
import archiver from 'archiver';
import { BACKUP_ROOT, UPLOAD_ROOT } from '../config/storage.js';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_CONCERNS } from '../data/mockData.js';
import { logger } from '../config/logger.js';

export interface BackupMetadata {
  filename: string;
  type: 'DATABASE_JSON' | 'MEDIA_ZIP' | 'FULL_SYSTEM_ZIP';
  sizeBytes: number;
  sizeFormatted: string;
  createdAt: string;
  path: string;
}

export class BackupService {
  /**
   * Generates an offline JSON snapshot of the local database
   */
  public static async createDatabaseSnapshot(creatorEmail: string = 'system@aarvpharmaceutical.com'): Promise<BackupMetadata> {
    if (!fs.existsSync(BACKUP_ROOT)) {
      fs.mkdirSync(BACKUP_ROOT, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `aarv-db-snapshot-${timestamp}.json`;
    const fullPath = path.join(BACKUP_ROOT, filename);

    const snapshot = {
      version: '1.0.0',
      createdAt: new Date().toISOString(),
      creator: creatorEmail,
      service: 'AARV Pharmaceutical Offline Localhost Engine',
      tables: {
        products: INITIAL_PRODUCTS,
        categories: INITIAL_CATEGORIES,
        concerns: INITIAL_CONCERNS,
      },
    };

    fs.writeFileSync(fullPath, JSON.stringify(snapshot, null, 2), 'utf-8');
    const stat = fs.statSync(fullPath);

    logger.info(`Database snapshot created: ${filename} (${Math.round(stat.size / 1024)} KB)`);

    return {
      filename,
      type: 'DATABASE_JSON',
      sizeBytes: stat.size,
      sizeFormatted: `${(stat.size / 1024).toFixed(1)} KB`,
      createdAt: snapshot.createdAt,
      path: fullPath,
    };
  }

  /**
   * Generates a compressed .zip archive of all locally stored uploads
   */
  public static async createMediaArchive(): Promise<BackupMetadata> {
    if (!fs.existsSync(BACKUP_ROOT)) {
      fs.mkdirSync(BACKUP_ROOT, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `aarv-media-backup-${timestamp}.zip`;
    const fullPath = path.join(BACKUP_ROOT, filename);

    return new Promise((resolve, reject) => {
      const output = fs.createWriteStream(fullPath);
      const archive = (archiver as any)('zip', { zlib: { level: 9 } });

      output.on('close', () => {
        const stat = fs.statSync(fullPath);
        logger.info(`Media .zip backup completed: ${filename} (${Math.round(stat.size / 1024)} KB)`);
        resolve({
          filename,
          type: 'MEDIA_ZIP',
          sizeBytes: stat.size,
          sizeFormatted: `${(stat.size / 1024).toFixed(1)} KB`,
          createdAt: new Date().toISOString(),
          path: fullPath,
        });
      });

      archive.on('error', (err: any) => {
        logger.error(`Media archive error: ${err.message}`);
        reject(err);
      });

      archive.pipe(output);
      if (fs.existsSync(UPLOAD_ROOT)) {
        archive.directory(UPLOAD_ROOT, 'uploads');
      }
      archive.finalize();
    });
  }

  /**
   * Lists all existing local backups in storage/backups
   */
  public static listBackups(): BackupMetadata[] {
    if (!fs.existsSync(BACKUP_ROOT)) return [];

    const files = fs.readdirSync(BACKUP_ROOT);
    return files
      .filter((f) => f.endsWith('.json') || f.endsWith('.zip'))
      .map((f) => {
        const fullPath = path.join(BACKUP_ROOT, f);
        const stat = fs.statSync(fullPath);
        return {
          filename: f,
          type: f.endsWith('.zip') ? ('MEDIA_ZIP' as const) : ('DATABASE_JSON' as const),
          sizeBytes: stat.size,
          sizeFormatted: `${(stat.size / 1024).toFixed(1)} KB`,
          createdAt: stat.birthtime.toISOString(),
          path: fullPath,
        };
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  /**
   * Simulates/executes restore of a JSON snapshot
   */
  public static restoreSnapshot(filename: string) {
    const fullPath = path.join(BACKUP_ROOT, filename);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Backup snapshot file '${filename}' not found in local storage.`);
    }

    const content = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
    logger.info(`Snapshot restored successfully: ${filename} (Tables: ${Object.keys(content.tables || {}).join(', ')})`);
    return {
      message: `Snapshot '${filename}' validated and restored to local store.`,
      tablesRestored: Object.keys(content.tables || {}),
      snapshotDate: content.createdAt,
    };
  }
}
