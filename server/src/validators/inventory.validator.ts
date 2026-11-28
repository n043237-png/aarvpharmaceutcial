import { z } from 'zod';

export const createBatchSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  productName: z.string().optional(),
  sku: z.string().optional(),
  batchNumber: z.string().min(3, 'Batch number is required'),
  mfdDate: z.string().optional(),
  expiryDate: z.string().optional(),
  mrp: z.number().positive('MRP must be positive').optional(),
  purchaseCost: z.number().nonnegative().optional(),
  sellingPrice: z.number().nonnegative().optional(),
  quantityReceived: z.number().int().positive('Quantity must be greater than zero'),
  reorderLevel: z.number().int().nonnegative().optional().default(20),
  warehouseLocation: z.string().optional().default('Main Solan Warehouse'),
  supplierId: z.string().optional(),
});

export const adjustStockSchema = z.object({
  type: z.enum(['STOCK_IN', 'STOCK_OUT']),
  quantity: z.number().int().positive('Quantity must be positive'),
  reason: z.string().min(3, 'Audit reason for stock movement is mandatory'),
});
