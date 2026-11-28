import { Router } from 'express';
import authRoutes from './auth.routes.js';
import productRoutes from './product.routes.js';
import categoryRoutes from './category.routes.js';
import orderRoutes from './order.routes.js';
import consultationRoutes from './consultation.routes.js';
import uploadRoutes from './upload.routes.js';
import adminRoutes from './admin.routes.js';
import contentRoutes from './content.routes.js';
import enterpriseRoutes from './enterprise.routes.js';

const apiRouter = Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/products', productRoutes);
apiRouter.use('/', categoryRoutes);
apiRouter.use('/orders', orderRoutes);
apiRouter.use('/consultations', consultationRoutes);
apiRouter.use('/upload', uploadRoutes);
apiRouter.use('/admin', adminRoutes);
apiRouter.use('/content', contentRoutes);
apiRouter.use('/enterprise', enterpriseRoutes);
apiRouter.use('/', enterpriseRoutes); // Mount directly for clean URLs e.g. /coupons, /search, /reports

// Health check endpoint
apiRouter.get('/health', (_req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'AARV Pharmaceutical Offline-First API',
    version: '1.0.0',
  });
});

export default apiRouter;
