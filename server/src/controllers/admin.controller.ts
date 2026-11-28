import { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { prisma } from '../config/db.js';
import { BACKUP_ROOT, LOGS_ROOT } from '../config/storage.js';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_CONCERNS } from '../data/mockData.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';
import { BackupService } from '../services/backup.service.js';
import { ApiResponse } from '../core/apiResponse.js';
import { NotFoundError } from '../core/apiError.js';
import { logger } from '../config/logger.js';

let localActivityLogs: Array<{ id: string; action: string; module: string; details: string; createdAt: string; userEmail: string }> = [
  { id: 'act-1', action: 'LOGIN', module: 'AUTH', details: 'Administrator session authenticated', createdAt: new Date().toISOString(), userEmail: 'admin@aarvpharmaceutical.com' },
  { id: 'act-2', action: 'INVENTORY_AUDIT', module: 'INVENTORY', details: 'Automated low stock threshold inspection passed', createdAt: new Date(Date.now() - 3600000).toISOString(), userEmail: 'system@aarvpharmaceutical.com' },
  { id: 'act-3', action: 'SEED_INITIALIZED', module: 'SYSTEM', details: '8 Classical Shastriya Formulations synchronized', createdAt: new Date(Date.now() - 7200000).toISOString(), userEmail: 'admin@aarvpharmaceutical.com' },
];

let localSettings: Record<string, string> = {
  companyName: 'AARV Pharmaceutical',
  supportEmail: 'care@aarvpharmaceutical.com',
  helplinePhone: '+91 98765 43210',
  plantLocation: 'Industrial Area, Solan - 173229, Himachal Pradesh, India',
  whatsappNumber: '+91 98765 43210',
  ayushLicenseNo: 'HP-AYU-MFG-084',
  lowStockThreshold: '15',
  freeShippingThreshold: '999',
  maintenanceMode: 'false',
};

// 1. Dashboard Overview Metrics
export async function getDashboardMetrics(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    let totalProducts = INITIAL_PRODUCTS.length;
    let totalCategories = INITIAL_CATEGORIES.length;
    let totalConcerns = INITIAL_CONCERNS.length;
    let totalEnquiries = 14;
    let totalApplications = 6;
    let totalDealers = 8;
    let lowStockCount = 2;
    let totalInventoryUnits = 475;
    let totalInventoryValue = 384500;

    try {
      const dbProductCount = await prisma.product.count({ where: { isDeleted: false } });
      if (dbProductCount > 0) totalProducts = dbProductCount;

      const dbCategoryCount = await prisma.category.count();
      if (dbCategoryCount > 0) totalCategories = dbCategoryCount;

      const dbEnquiryCount = await prisma.enquiry.count();
      if (dbEnquiryCount > 0) totalEnquiries = dbEnquiryCount;

      const dbAppCount = await prisma.careerApplication.count();
      if (dbAppCount > 0) totalApplications = dbAppCount;

      const dbDealerCount = await prisma.dealer.count({ where: { isDeleted: false } });
      if (dbDealerCount > 0) totalDealers = dbDealerCount;
    } catch (e) {}

    const data = {
      summary: {
        totalProducts,
        totalCategories,
        totalConcerns,
        totalEnquiries,
        totalApplications,
        totalDealers,
        lowStockCount,
        totalInventoryUnits,
        totalInventoryValue,
        monthlyVisitors: 34820,
        ordersThisMonth: 124,
      },
      charts: {
        monthlyVisitors: [
          { month: 'Jun', visitors: 18200 },
          { month: 'Jul', visitors: 22400 },
          { month: 'Aug', visitors: 26800 },
          { month: 'Sep', visitors: 29500 },
          { month: 'Oct', visitors: 32100 },
          { month: 'Nov', visitors: 34820 },
        ],
        enquiriesTrend: [
          { week: 'Week 1', inquiries: 24 },
          { week: 'Week 2', inquiries: 38 },
          { week: 'Week 3', inquiries: 42 },
          { week: 'Week 4', inquiries: 51 },
        ],
        categoryDistribution: [
          { name: 'Joint & Pain', percentage: 35 },
          { name: 'Digestion & Liver', percentage: 25 },
          { name: 'Immunity & Rasayana', percentage: 25 },
          { name: 'Specialized Formulations', percentage: 15 },
        ],
      },
      recentActivities: localActivityLogs.slice(0, 6),
    };

    ApiResponse.success(res, data, 'Dashboard telemetry generated successfully.');
  } catch (error) {
    next(error);
  }
}

// 2. Local Database & Media Backup
export async function createLocalBackup(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const creator = req.user?.email || 'admin@aarvpharmaceutical.com';
    const type = req.body?.type || 'DATABASE_JSON';

    let result;
    if (type === 'MEDIA_ZIP') {
      result = await BackupService.createMediaArchive();
    } else {
      result = await BackupService.createDatabaseSnapshot(creator);
    }

    localActivityLogs.unshift({
      id: `act-${Date.now()}`,
      action: 'DATABASE_BACKUP_CREATED',
      module: 'BACKUP',
      details: `Generated snapshot ${result.filename} (${result.sizeFormatted}) locally on disk`,
      createdAt: new Date().toISOString(),
      userEmail: creator,
    });

    ApiResponse.created(res, result, 'Local backup snapshot archived to storage/backups');
  } catch (error) {
    next(error);
  }
}

export function listBackups(_req: Request, res: Response, next: NextFunction): void {
  try {
    const backups = BackupService.listBackups();
    ApiResponse.success(res, backups, 'Local backups retrieved');
  } catch (error) {
    next(error);
  }
}

export function downloadBackupFile(req: Request, res: Response, next: NextFunction): void {
  try {
    const { filename } = req.params;
    const cleanFilename = path.basename(filename);
    const fullPath = path.join(BACKUP_ROOT, cleanFilename);

    if (!fs.existsSync(fullPath)) {
      throw new NotFoundError(`Backup file '${filename}' does not exist.`);
    }

    res.download(fullPath, cleanFilename);
  } catch (error) {
    next(error);
  }
}

export function restoreLocalBackup(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  try {
    const { filename } = req.body;
    const result = BackupService.restoreSnapshot(filename);

    localActivityLogs.unshift({
      id: `act-${Date.now()}`,
      action: 'SNAPSHOT_RESTORED',
      module: 'RESTORE',
      details: `Restored local database state from ${filename}`,
      createdAt: new Date().toISOString(),
      userEmail: req.user?.email || 'admin@aarvpharmaceutical.com',
    });

    ApiResponse.success(res, result, result.message);
  } catch (error) {
    next(error);
  }
}

// 3. System Settings
export function getSystemSettings(_req: Request, res: Response): void {
  ApiResponse.success(res, localSettings, 'Settings retrieved');
}

export function updateSystemSettings(req: AuthenticatedRequest, res: Response): void {
  localSettings = { ...localSettings, ...req.body };
  localActivityLogs.unshift({
    id: `act-${Date.now()}`,
    action: 'SETTINGS_UPDATED',
    module: 'SETTINGS',
    details: 'System operational settings modified by administrator',
    createdAt: new Date().toISOString(),
    userEmail: req.user?.email || 'admin@aarvpharmaceutical.com',
  });

  ApiResponse.success(res, localSettings, 'Settings saved successfully');
}

// 4. Activity Logs
export function getActivityLogs(_req: Request, res: Response): void {
  ApiResponse.success(res, localActivityLogs, 'Activity logs retrieved');
}

// 5. Read Winston Logs from disk
export function getSystemLogs(req: Request, res: Response, next: NextFunction): void {
  try {
    const type = req.query.type === 'error' ? 'error.log' : req.query.type === 'security' ? 'security.log' : 'combined.log';
    const logPath = path.join(LOGS_ROOT, type);

    if (!fs.existsSync(logPath)) {
      ApiResponse.success(res, [], `No entries in ${type} yet`);
      return;
    }

    const lines = fs.readFileSync(logPath, 'utf-8').trim().split('\n');
    const recent = lines
      .slice(-100)
      .map((l) => {
        try {
          return JSON.parse(l);
        } catch {
          return { raw: l };
        }
      })
      .reverse();

    ApiResponse.success(res, recent, `Latest 100 entries from ${type}`);
  } catch (error) {
    next(error);
  }
}
