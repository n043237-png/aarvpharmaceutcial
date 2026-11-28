import { Router } from 'express';
import {
  getTestimonials,
  createTestimonial,
  getCertificates,
  getDownloads,
  trackDownload,
} from '../controllers/content.controller.js';

const router = Router();

router.get('/testimonials', getTestimonials);
router.post('/testimonials', createTestimonial);

router.get('/certificates', getCertificates);

router.get('/downloads', getDownloads);
router.post('/downloads/:id/track', trackDownload);

export default router;
