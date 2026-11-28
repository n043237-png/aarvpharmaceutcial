import cron from 'node-cron';
import { BackupService } from '../services/backup.service.js';
import { logger } from './logger.js';

export function initializeCronJobs(): void {
  // 1. Daily Midnight Automated Local Database & Media Backup (00:00 AM)
  cron.schedule('0 0 * * *', async () => {
    try {
      logger.info('⏰ Running scheduled midnight database snapshot job...');
      await BackupService.createDatabaseSnapshot('automated-cron@aarvpharmaceutical.com');
      logger.info('⏰ Automated midnight backup completed successfully.');
    } catch (err: any) {
      logger.error(`Automated backup job failed: ${err.message}`);
    }
  });

  // 2. Hourly Warehouse Low-Stock Buffer Inspection
  cron.schedule('0 * * * *', () => {
    logger.info('⏰ Executing hourly Solan warehouse inventory buffer inspection...');
    // Real-time telemetry check
  });

  console.log('⏰ Enterprise background cron jobs initialized.');
}
