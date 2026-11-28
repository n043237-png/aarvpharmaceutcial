import { Router } from 'express';
import {
  uploadSingleFile,
  uploadMultipleFiles,
  listFiles,
  deleteFile,
} from '../controllers/upload.controller.js';
import { localUpload } from '../config/storage.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { uploadLimiter } from '../middleware/rateLimiter.middleware.js';

const router = Router();

router.post('/', uploadLimiter, localUpload.single('file'), uploadSingleFile);
router.post('/multiple', uploadLimiter, localUpload.array('files', 10), uploadMultipleFiles);
router.get('/', listFiles);
router.delete('/:id', authenticate, deleteFile);

export default router;
