import fs from 'fs';
import path from 'path';
import multer from 'multer';

// Root storage directories located inside the server directory
export const SERVER_ROOT = process.cwd();
export const STORAGE_ROOT = path.resolve(SERVER_ROOT, 'storage');
export const UPLOAD_ROOT = path.resolve(STORAGE_ROOT, 'uploads');
export const BACKUP_ROOT = path.resolve(STORAGE_ROOT, 'backups');
export const LOGS_ROOT = path.resolve(STORAGE_ROOT, 'logs');

// Also preserve direct uploads/ and backups/ symlinks or fallbacks for backwards compatibility
export const LEGACY_UPLOAD_ROOT = path.resolve(SERVER_ROOT, 'uploads');
export const LEGACY_BACKUP_ROOT = path.resolve(SERVER_ROOT, 'backups');

export const SUB_DIRECTORIES = [
  'products',
  'blogs',
  'banners',
  'gallery',
  'certificates',
  'catalogues',
  'resumes',
  'prescriptions',
  'lab_reports',
  'documents',
  'temp',
] as const;

export type UploadCategory = typeof SUB_DIRECTORIES[number];

// Ensure all local upload directories exist on server boot (Offline First)
export function initializeLocalStorage(): void {
  const dirsToCreate = [
    STORAGE_ROOT,
    UPLOAD_ROOT,
    BACKUP_ROOT,
    LOGS_ROOT,
    LEGACY_UPLOAD_ROOT,
    LEGACY_BACKUP_ROOT,
  ];

  for (const dir of dirsToCreate) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  for (const dir of SUB_DIRECTORIES) {
    const fullPath = path.join(UPLOAD_ROOT, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }

    // Keep legacy folder available too
    const legacyFullPath = path.join(LEGACY_UPLOAD_ROOT, dir);
    if (!fs.existsSync(legacyFullPath)) {
      fs.mkdirSync(legacyFullPath, { recursive: true });
    }
  }

  console.log(`📁 Local storage architecture initialized at: ${STORAGE_ROOT}`);
}

// Multer Disk Storage configured for local file persistence
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const category = (req.body.category as UploadCategory) || 'products';
    const targetDir = SUB_DIRECTORIES.includes(category)
      ? path.join(UPLOAD_ROOT, category)
      : path.join(UPLOAD_ROOT, 'products');

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    cb(null, targetDir);
  },
  filename: (_req, file, cb) => {
    const cleanName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    const extension = path.extname(cleanName);
    const basename = path.basename(cleanName, extension);
    cb(null, `${basename}-${uniqueSuffix}${extension}`);
  },
});

// File filter supporting images, PDFs, docs, CSV, JSON
export const localFileFilter = (
  _req: any,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  const allowedMimes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/svg+xml',
    'image/avif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/csv',
    'application/json',
  ];

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Unsupported file type: ${file.mimetype}. Allowed: Images, PDF, Docs, CSV`));
  }
};

export const localUpload = multer({
  storage,
  fileFilter: localFileFilter,
  limits: {
    fileSize: 25 * 1024 * 1024, // 25 MB max per file
    files: 10, // Max 10 files per request
  },
});
