import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import path from 'path';
import { env } from './config/env.js';
import { testDbConnection } from './config/db.js';
import { initializeLocalStorage, UPLOAD_ROOT, LEGACY_UPLOAD_ROOT } from './config/storage.js';
import { setupSwagger } from './config/swagger.js';
import { initializeCronJobs } from './config/cron.js';
import { logger } from './config/logger.js';
import { generalLimiter } from './middleware/rateLimiter.middleware.js';
import apiRouter from './routes/index.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();

// 1. Initialize local offline storage folders on startup
initializeLocalStorage();

// 2. Initialize background scheduled cron jobs
initializeCronJobs();

// 3. Security & Optimization Middlewares
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }, // Allows Next.js to display locally served images
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://cdnjs.cloudflare.com"],
        scriptSrcAttr: ["'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https:"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", "http://localhost:3000", "http://localhost:5000"],
      },
    },
  })
);

const allowedOrigins = [
  ...env.CORS_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean),
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(compression());
app.use(generalLimiter);

// 4. HTTP Request Logging
app.use(
  morgan('short', {
    stream: {
      write: (message: string) => logger.info(message.trim()),
    },
  })
);

app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));
app.use(cookieParser(env.COOKIE_SECRET));

// 5. Serve Local Offline Uploads Directly from Host Disk
app.use('/uploads', express.static(UPLOAD_ROOT));
app.use('/storage/uploads', express.static(UPLOAD_ROOT));
app.use('/uploads', express.static(LEGACY_UPLOAD_ROOT));

// 6. Mount OpenAPI / Swagger Documentation
setupSwagger(app);

// 7. Mount Enterprise API Routes
app.use(env.API_PREFIX, apiRouter);

// 8. Global Centralized Error Handling Layer
app.use(errorHandler);

// 9. Server Listen & DB Connection Check
const PORT = env.PORT || 5000;
const server = app.listen(PORT, async () => {
  console.log('🌿 ========================================================');
  console.log(`🌿 AARV Pharmaceutical API Server Running`);
  console.log(`🌿 Environment: ${env.NODE_ENV}`);
  console.log(`🌿 URL:         http://localhost:${PORT}`);
  console.log(`🌿 API Prefix:  http://localhost:${PORT}${env.API_PREFIX}`);
  console.log(`🌿 Swagger Docs:http://localhost:${PORT}/api/docs`);
  console.log(`🌿 Local Disk:  ${UPLOAD_ROOT}`);
  console.log('🌿 ========================================================');

  await testDbConnection();
});

// Process handling
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
  });
});

export default app;
