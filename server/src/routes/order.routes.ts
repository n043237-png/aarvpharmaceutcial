import { Router } from 'express';
import { createOrder, getOrders } from '../controllers/order.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

// Guest or Authenticated users can place an order
router.post('/', createOrder);
// View user/admin orders
router.get('/', authenticate, getOrders);

export default router;
