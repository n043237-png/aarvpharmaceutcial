import { prisma, isDbAvailable } from '../config/db.js';
import { NotFoundError, BadRequestError } from '../core/apiError.js';
import { logger } from '../config/logger.js';

interface BatchData {
  productId: string;
  productName?: string;
  sku?: string;
  batchNumber: string;
  mfdDate?: string;
  expiryDate?: string;
  mrp?: number;
  purchaseCost?: number;
  sellingPrice?: number;
  quantityReceived: number;
  reorderLevel?: number;
  warehouseLocation?: string;
  supplierId?: string;
}

let localBatches: Array<any> = [
  {
    id: 'batch-01',
    productId: 'aarv-p1',
    productName: 'Paralytic-Go Oil',
    sku: 'AARV-PGO-200',
    batchNumber: 'PGO-2026-B04',
    mfgDate: '2026-02-10',
    expDate: '2029-01-31',
    mrp: 649,
    unitCost: 195,
    quantityReceived: 500,
    currentStock: 48,
    reorderLevel: 25,
    warehouseLocation: 'Solan Central Store - Bay A3',
    status: 'IN_STOCK',
  },
  {
    id: 'batch-02',
    productId: 'aarv-p2',
    productName: 'AARV Pileflix Ointment',
    sku: 'AARV-PFL-050',
    batchNumber: 'PFL-2026-B02',
    mfgDate: '2026-03-01',
    expDate: '2028-02-28',
    mrp: 320,
    unitCost: 85,
    quantityReceived: 300,
    currentStock: 12,
    reorderLevel: 20,
    warehouseLocation: 'Solan Central Store - Bay B1',
    status: 'LOW_STOCK',
  },
];

let localMovementLogs: Array<any> = [
  {
    id: 'inv-1',
    batchNumber: 'PGO-2026-B04',
    productName: 'Paralytic-Go Oil',
    type: 'STOCK_OUT',
    quantity: 12,
    reason: 'Dealer Order Dispatch: Sanjeevani Ayurvedic Distributors',
    user: 'Inventory Manager',
    timestamp: new Date().toISOString(),
  },
];

export class InventoryService {
  public static async listBatches(search?: string, status?: string) {
    if (isDbAvailable()) {
      try {
        const where: any = {};
        if (search) {
          where.OR = [
            { batchNumber: { contains: search, mode: 'insensitive' } },
            { product: { name: { contains: search, mode: 'insensitive' } } },
          ];
        }
        const batches = await prisma.inventoryBatch.findMany({
          where,
          include: { product: true, supplier: true },
          orderBy: { createdAt: 'desc' },
        });
        if (batches.length > 0) return batches;
      } catch (e) {}
    }

    let filtered = [...localBatches];
    if (status) filtered = filtered.filter((b) => b.status === status);
    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.batchNumber.toLowerCase().includes(s) ||
          b.productName.toLowerCase().includes(s) ||
          b.sku.toLowerCase().includes(s)
      );
    }
    return filtered;
  }

  public static async createBatch(data: BatchData, userEmail?: string) {
    const qty = data.quantityReceived;
    const reorder = data.reorderLevel || 20;

    const newBatch = {
      id: `batch-${Date.now()}`,
      productId: data.productId,
      productName: data.productName || 'Herbal Formulation',
      sku: data.sku || `SKU-${Date.now()}`,
      batchNumber: data.batchNumber,
      mfgDate: data.mfdDate || new Date().toISOString().split('T')[0],
      expDate: data.expiryDate || '2029-01-01',
      mrp: data.mrp || 0,
      unitCost: data.purchaseCost || 0,
      quantityReceived: qty,
      currentStock: qty,
      reorderLevel: reorder,
      warehouseLocation: data.warehouseLocation || 'Solan Central Store',
      status: qty > reorder ? 'IN_STOCK' : 'LOW_STOCK',
    };

    localBatches.unshift(newBatch);

    localMovementLogs.unshift({
      id: `inv-${Date.now()}`,
      batchNumber: newBatch.batchNumber,
      productName: newBatch.productName,
      type: 'INITIAL_STOCK',
      quantity: qty,
      reason: 'Batch Production Intake Released',
      user: userEmail || 'system@aarvpharmaceutical.com',
      timestamp: new Date().toISOString(),
    });

    logger.info(`New Inventory Batch Registered: ${newBatch.batchNumber} (${qty} units)`);
    return newBatch;
  }

  public static async adjustStock(
    batchId: string,
    type: 'STOCK_IN' | 'STOCK_OUT',
    quantity: number,
    reason: string,
    userEmail?: string
  ) {
    const idx = localBatches.findIndex((b) => b.id === batchId || b.batchNumber === batchId);
    if (idx === -1) throw new NotFoundError('Inventory batch not found.');

    const batch = localBatches[idx];
    if (type === 'STOCK_IN') {
      batch.currentStock += quantity;
    } else {
      if (batch.currentStock < quantity) {
        throw new BadRequestError(`Insufficient stock. Available: ${batch.currentStock}, Requested: ${quantity}`);
      }
      batch.currentStock -= quantity;
    }

    batch.status =
      batch.currentStock <= 5
        ? 'CRITICAL_LOW'
        : batch.currentStock <= batch.reorderLevel
        ? 'LOW_STOCK'
        : 'IN_STOCK';

    localBatches[idx] = batch;

    const logEntry = {
      id: `inv-${Date.now()}`,
      batchNumber: batch.batchNumber,
      productName: batch.productName,
      type,
      quantity,
      reason,
      user: userEmail || 'admin@aarvpharmaceutical.com',
      timestamp: new Date().toISOString(),
    };
    localMovementLogs.unshift(logEntry);

    logger.info(`Stock Adjustment: ${type} ${quantity} units for ${batch.batchNumber} - Reason: ${reason}`);
    return { batch, log: logEntry };
  }

  public static getLogs() {
    return localMovementLogs;
  }
}
