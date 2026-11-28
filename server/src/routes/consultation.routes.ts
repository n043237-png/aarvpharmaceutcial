import { Router } from 'express';
import { requestConsultation, getConsultations } from '../controllers/consultation.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/', requestConsultation);
router.get('/', authenticate, getConsultations);

export default router;
