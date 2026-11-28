import { Router } from 'express';
import {
  getProducts,
  getProductBySlug,
  getRelatedProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  bulkProductAction,
} from '../controllers/product.controller.js';
import { authenticate, requireRole } from '../middleware/auth.middleware.js';
import { validateRequest } from '../middleware/validation.middleware.js';
import {
  productQuerySchema,
  createProductSchema,
  updateProductSchema,
  bulkActionSchema,
} from '../validators/product.validator.js';

const router = Router();

router.get('/', validateRequest({ query: productQuerySchema as any }), getProducts);
router.get('/related/:slug', getRelatedProducts);
router.get('/:slug', getProductBySlug);

// Admin Protected Operations
router.post('/', authenticate, requireRole('ADMIN', 'INVENTORY_MANAGER'), validateRequest({ body: createProductSchema }), createProduct);
router.put('/:id', authenticate, requireRole('ADMIN', 'INVENTORY_MANAGER'), validateRequest({ body: updateProductSchema }), updateProduct);
router.delete('/:id', authenticate, requireRole('ADMIN'), deleteProduct);
router.post('/bulk', authenticate, requireRole('ADMIN'), validateRequest({ body: bulkActionSchema }), bulkProductAction);

export default router;
