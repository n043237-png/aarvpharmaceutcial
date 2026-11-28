import { Request, Response } from 'express';
import { prisma } from '../config/db.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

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
    currentStock: 12, // Low stock
    reorderLevel: 20,
    warehouseLocation: 'Solan Central Store - Bay B1',
    status: 'LOW_STOCK',
  },
  {
    id: 'batch-03',
    productId: 'aarv-p3',
    productName: 'Ayush Kwath Kadha',
    sku: 'AARV-AKK-100',
    batchNumber: 'AKK-2026-B09',
    mfgDate: '2026-01-15',
    expDate: '2028-12-31',
    mrp: 275,
    unitCost: 70,
    quantityReceived: 800,
    currentStock: 195,
    reorderLevel: 50,
    warehouseLocation: 'Solan Central Store - Bay C2',
    status: 'IN_STOCK',
  },
  {
    id: 'batch-04',
    productId: 'aarv-p4',
    productName: 'AARV Liveramrit DS Syrup',
    sku: 'AARV-LVR-200',
    batchNumber: 'LVR-2026-B01',
    mfgDate: '2026-02-20',
    expDate: '2029-01-20',
    mrp: 385,
    unitCost: 110,
    quantityReceived: 450,
    currentStock: 6, // Critical low stock
    reorderLevel: 30,
    warehouseLocation: 'Solan Central Store - Bay B4',
    status: 'CRITICAL_LOW',
  },
];

let localInventoryLogs: Array<any> = [
  {
    id: 'inv-log-1',
    batchNumber: 'PGO-2026-B04',
    productName: 'Paralytic-Go Oil',
    type: 'STOCK_OUT',
    quantity: 12,
    reason: 'Dealer Order Dispatch: Sanjeevani Ayurvedic Distributors',
    user: 'Inventory Manager',
    timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: 'inv-log-2',
    batchNumber: 'AKK-2026-B09',
    productName: 'Ayush Kwath Kadha',
    type: 'STOCK_IN',
    quantity: 200,
    reason: 'Solan Formulation Plant Finished Goods Intake',
    user: 'Production Supervisor',
    timestamp: new Date(Date.now() - 3600000 * 28).toISOString(),
  },
];

export async function getBatches(req: Request, res: Response): Promise<void> {
  try {
    const { status, search } = req.query;

    try {
      const where: any = {};
      if (search) {
        where.OR = [
          { batchNumber: { contains: String(search), mode: 'insensitive' } },
          { product: { name: { contains: String(search), mode: 'insensitive' } } },
        ];
      }

      const dbBatches = await prisma.inventoryBatch.findMany({
        where,
        include: { product: true },
        orderBy: { createdAt: 'desc' },
      });

      if (dbBatches && dbBatches.length > 0) {
        res.json({ success: true, count: dbBatches.length, data: dbBatches });
        return;
      }
    } catch (e) {}

    let filtered = [...localBatches];
    if (status) filtered = filtered.filter((b) => b.status === status);
    if (search) {
      const s = String(search).toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.batchNumber.toLowerCase().includes(s) ||
          b.productName.toLowerCase().includes(s) ||
          b.sku.toLowerCase().includes(s)
      );
    }

    res.json({ success: true, count: filtered.length, data: filtered });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function createBatch(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const {
      productId,
      productName,
      sku,
      batchNumber,
      mfgDate,
      expDate,
      mrp,
      unitCost,
      quantityReceived,
      reorderLevel,
      warehouseLocation,
    } = req.body;

    const initialStock = parseInt(quantityReceived, 10) || 0;
    const reorder = parseInt(reorderLevel, 10) || 20;

    const newBatch = {
      id: `batch-${Date.now()}`,
      productId: productId || `prod-${Date.now()}`,
      productName: productName || 'Ayurvedic Formulation',
      sku: sku || `SKU-${Date.now()}`,
      batchNumber: batchNumber || `BATCH-${Date.now()}`,
      mfgDate: mfgDate || new Date().toISOString().split('T')[0],
      expDate: expDate || new Date(Date.now() + 86400000 * 730).toISOString().split('T')[0],
      mrp: parseFloat(mrp) || 0,
      unitCost: parseFloat(unitCost) || 0,
      quantityReceived: initialStock,
      currentStock: initialStock,
      reorderLevel: reorder,
      warehouseLocation: warehouseLocation || 'Solan Central Warehouse',
      status: initialStock > reorder ? 'IN_STOCK' : 'LOW_STOCK',
    };

    localBatches.unshift(newBatch);

    localInventoryLogs.unshift({
      id: `inv-log-${Date.now()}`,
      batchNumber: newBatch.batchNumber,
      productName: newBatch.productName,
      type: 'INITIAL_STOCK',
      quantity: initialStock,
      reason: 'Batch Production Registered',
      user: req.user?.email || 'admin@aarvpharmaceutical.com',
      timestamp: new Date().toISOString(),
    });

    res.status(201).json({ success: true, message: 'Batch registered successfully', data: newBatch });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function adjustStock(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { batchId } = req.params;
    const { type, quantity, reason } = req.body; // type: 'STOCK_IN' | 'STOCK_OUT'
    const qty = parseInt(quantity, 10);

    const index = localBatches.findIndex((b) => b.id === batchId);
    if (index === -1) {
      res.status(404).json({ success: false, message: 'Inventory batch not found' });
      return;
    }

    const batch = localBatches[index];
    if (type === 'STOCK_IN') {
      batch.currentStock += qty;
    } else if (type === 'STOCK_OUT') {
      if (batch.currentStock < qty) {
        res.status(400).json({ success: false, message: `Insufficient stock (available: ${batch.currentStock})` });
        return;
      }
      batch.currentStock -= qty;
    }

    batch.status =
      batch.currentStock <= 5
        ? 'CRITICAL_LOW'
        : batch.currentStock <= batch.reorderLevel
        ? 'LOW_STOCK'
        : 'IN_STOCK';

    localBatches[index] = batch;

    localInventoryLogs.unshift({
      id: `inv-log-${Date.now()}`,
      batchNumber: batch.batchNumber,
      productName: batch.productName,
      type,
      quantity: qty,
      reason: reason || 'Manual stock adjustment by warehouse personnel',
      user: req.user?.email || 'admin@aarvpharmaceutical.com',
      timestamp: new Date().toISOString(),
    });

    res.json({ success: true, message: 'Stock updated', data: batch });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export function getInventoryLogs(_req: Request, res: Response): void {
  res.json({ success: true, count: localInventoryLogs.length, data: localInventoryLogs });
}
