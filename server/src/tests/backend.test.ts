import { describe, it } from 'node:test';
import assert from 'node:assert';
import { AuthService } from '../services/auth.service.js';
import { ProductService } from '../services/product.service.js';
import { InventoryService } from '../services/inventory.service.js';
import { BackupService } from '../services/backup.service.js';
import { ImageOptimizationService } from '../services/imageOptimization.service.js';

describe('AARV Pharmaceutical - Enterprise Backend Architecture Tests', () => {

  // 1. Authentication & RBAC Service Tests
  describe('Authentication & Security', () => {
    it('should authenticate master administrator with valid credentials', async () => {
      const result = await AuthService.login(
        'admin@aarvpharmaceutical.com',
        'aarv_admin_pass',
        '127.0.0.1'
      );

      assert.ok(result.tokens.accessToken, 'Access token should be issued');
      assert.ok(result.tokens.refreshToken, 'Refresh token should be issued');
      assert.strictEqual(result.user.role, 'SUPER_ADMIN', 'Should have SUPER_ADMIN role');
    });

    it('should reject invalid passwords with 401 Unauthorized', async () => {
      await assert.rejects(
        async () => {
          await AuthService.login('admin@aarvpharmaceutical.com', 'wrong_password_xyz', '127.0.0.1');
        },
        (err: any) => err.statusCode === 401
      );
    });

    it('should issue new access token from valid refresh token', async () => {
      const loginRes = await AuthService.login(
        'admin@aarvpharmaceutical.com',
        'aarv_admin_pass',
        '127.0.0.1'
      );

      const refreshRes = await AuthService.refreshAccessToken(loginRes.tokens.refreshToken);
      assert.ok(refreshRes.accessToken, 'New access token should be minted');
    });
  });

  // 2. Product Catalog & Search Engine Tests
  describe('Product Catalog & Shastriya Formulations', () => {
    it('should list products with default pagination and active items', async () => {
      const res = await ProductService.listProducts({ page: 1, limit: 10 });
      assert.ok(res.items.length > 0, 'Catalog should return formulation items');
      assert.ok(res.total >= res.items.length, 'Total should reflect catalog count');
    });

    it('should retrieve single product by slug', async () => {
      const product = await ProductService.getProductBySlugOrId('aarv-paralytic-go-oil');
      assert.strictEqual(product.slug, 'aarv-paralytic-go-oil');
      assert.strictEqual(product.sku, 'AARV-PGO-200');
    });

    it('should perform keyword search on formulation names', async () => {
      const res = await ProductService.listProducts({ search: 'Paralytic' });
      assert.ok(res.items.length > 0, 'Search should match Paralytic');
      assert.ok(res.items[0].name.includes('Paralytic'), 'Matched item name must contain keyword');
    });
  });

  // 3. Inventory & Warehouse Batch Logic Tests
  describe('Inventory & Batch Movement', () => {
    it('should list active batches from Solan warehouse', async () => {
      const batches = await InventoryService.listBatches();
      assert.ok(batches.length > 0, 'Batches list should contain entries');
      assert.ok(batches[0].batchNumber, 'Batch must have a unique batch number');
    });

    it('should record Stock In intake and update current stock balance', async () => {
      const batches = await InventoryService.listBatches();
      const targetBatch = batches[0];
      const initialStock = targetBatch.currentStock;

      const adjustRes = await InventoryService.adjustStock(
        targetBatch.id,
        'STOCK_IN',
        25,
        'Solan Plant Finished Goods Intake',
        'admin@aarvpharmaceutical.com'
      );

      assert.strictEqual(adjustRes.batch.currentStock, initialStock + 25, 'Stock should increment by 25');
      assert.strictEqual(adjustRes.log.type, 'STOCK_IN');
    });

    it('should reject Stock Out when requested quantity exceeds available stock', async () => {
      const batches = await InventoryService.listBatches();
      const targetBatch = batches[0];

      await assert.rejects(
        async () => {
          await InventoryService.adjustStock(
            targetBatch.id,
            'STOCK_OUT',
            999999, // Impossible quantity
            'Test Overdraft',
            'admin@aarvpharmaceutical.com'
          );
        },
        (err: any) => err.statusCode === 400
      );
    });
  });

  // 4. Backup & Local Snapshot Engine Tests
  describe('Disaster Recovery & Offline Snapshots', () => {
    it('should generate an offline database JSON snapshot to storage/backups', async () => {
      const snapshot = await BackupService.createDatabaseSnapshot('automated-test@aarvpharmaceutical.com');
      assert.ok(snapshot.filename.endsWith('.json'), 'Snapshot filename must be JSON');
      assert.ok(snapshot.sizeBytes > 0, 'Snapshot must not be empty');
      assert.strictEqual(snapshot.type, 'DATABASE_JSON');
    });

    it('should list historical backups on local disk', () => {
      const backups = BackupService.listBackups();
      assert.ok(Array.isArray(backups), 'Backups must return an array');
      assert.ok(backups.length > 0, 'At least one backup must exist on disk');
    });
  });
});
