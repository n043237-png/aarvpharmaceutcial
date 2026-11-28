import { Router } from 'express';
import {
  getDashboardMetrics,
  createLocalBackup,
  listBackups,
  downloadBackupFile,
  restoreLocalBackup,
  getSystemSettings,
  updateSystemSettings,
  getActivityLogs,
  getSystemLogs,
} from '../controllers/admin.controller.js';
import {
  getEnquiries,
  createEnquiry,
  updateEnquiryStatus,
  deleteEnquiry,
} from '../controllers/enquiry.controller.js';
import {
  getApplications,
  createApplication,
  updateApplicationStatus,
  deleteApplication,
} from '../controllers/career.controller.js';
import {
  getDealers,
  createDealer,
  updateDealerStatus,
  deleteDealer,
} from '../controllers/dealer.controller.js';
import {
  getBanners,
  createBanner,
  updateBanner,
  deleteBanner,
} from '../controllers/banner.controller.js';
import {
  getBatches,
  createBatch,
  adjustStock,
  getInventoryLogs,
} from '../controllers/inventory.controller.js';
import {
  getBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from '../controllers/blog.controller.js';
import { authenticate, requireRole } from '../middleware/auth.middleware.js';

const router = Router();

// Dashboard Metrics
router.get('/metrics', getDashboardMetrics);

// Backup, Restore & Logs
router.get('/backups', authenticate, requireRole('ADMIN'), listBackups);
router.post('/backups', authenticate, requireRole('ADMIN'), createLocalBackup);
router.get('/backups/download/:filename', authenticate, requireRole('ADMIN'), downloadBackupFile);
router.post('/backups/restore', authenticate, requireRole('ADMIN'), restoreLocalBackup);
router.get('/logs', authenticate, requireRole('ADMIN'), getSystemLogs);

// System Settings & Activity Logs
router.get('/settings', getSystemSettings);
router.put('/settings', authenticate, requireRole('ADMIN'), updateSystemSettings);
router.get('/activity-logs', authenticate, requireRole('ADMIN'), getActivityLogs);

// Contact Enquiries
router.get('/enquiries', authenticate, requireRole('ADMIN'), getEnquiries);
router.post('/enquiries', createEnquiry);
router.put('/enquiries/:id', authenticate, requireRole('ADMIN'), updateEnquiryStatus);
router.delete('/enquiries/:id', authenticate, requireRole('ADMIN'), deleteEnquiry);

// Career Applications
router.get('/careers', authenticate, requireRole('ADMIN', 'HR_MANAGER'), getApplications);
router.post('/careers', createApplication);
router.put('/careers/:id', authenticate, requireRole('ADMIN', 'HR_MANAGER'), updateApplicationStatus);
router.delete('/careers/:id', authenticate, requireRole('ADMIN', 'HR_MANAGER'), deleteApplication);

// Dealer Management
router.get('/dealers', authenticate, requireRole('ADMIN'), getDealers);
router.post('/dealers', createDealer);
router.put('/dealers/:id', authenticate, requireRole('ADMIN'), updateDealerStatus);
router.delete('/dealers/:id', authenticate, requireRole('ADMIN'), deleteDealer);

// Banners & Promos
router.get('/banners', getBanners);
router.post('/banners', authenticate, requireRole('ADMIN', 'CONTENT_MANAGER', 'MARKETING_MANAGER'), createBanner);
router.put('/banners/:id', authenticate, requireRole('ADMIN', 'CONTENT_MANAGER', 'MARKETING_MANAGER'), updateBanner);
router.delete('/banners/:id', authenticate, requireRole('ADMIN'), deleteBanner);

// Inventory & Warehouse Batches
router.get('/inventory/batches', authenticate, requireRole('ADMIN', 'INVENTORY_MANAGER'), getBatches);
router.post('/inventory/batches', authenticate, requireRole('ADMIN', 'INVENTORY_MANAGER'), createBatch);
router.post('/inventory/adjust/:batchId', authenticate, requireRole('ADMIN', 'INVENTORY_MANAGER'), adjustStock);
router.get('/inventory/logs', authenticate, requireRole('ADMIN', 'INVENTORY_MANAGER'), getInventoryLogs);

// Blogs & Articles
router.get('/blogs', getBlogPosts);
router.post('/blogs', authenticate, requireRole('ADMIN', 'CONTENT_MANAGER'), createBlogPost);
router.put('/blogs/:id', authenticate, requireRole('ADMIN', 'CONTENT_MANAGER'), updateBlogPost);
router.delete('/blogs/:id', authenticate, requireRole('ADMIN'), deleteBlogPost);

export default router;
