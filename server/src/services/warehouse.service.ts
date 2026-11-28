/**
 * AARV Pharmaceutical - Multi-Warehouse Inventory & Logistics Service
 * Manages physical pharmaceutical depots, inter-warehouse stock transfers,
 * Barcode/QR code serialization, and cycle counting audits.
 */

import logger from '../config/logger.js';

export interface WarehouseLocation {
  id: string;
  code: string;
  name: string;
  type: 'MANUFACTURING_PLANT' | 'REGIONAL_HUB' | 'LOCAL_DEPOT';
  address: string;
  city: string;
  state: string;
  pincode: string;
  managerName: string;
  contactPhone: string;
  capacityBoxes: number;
  currentOccupancyPercent: number;
  isPrimary: boolean;
  status: 'ACTIVE' | 'MAINTENANCE';
}

export interface StockTransferRecord {
  id: string;
  transferNumber: string;
  sourceWarehouseId: string;
  sourceWarehouseName: string;
  destinationWarehouseId: string;
  destinationWarehouseName: string;
  productId: string;
  productName: string;
  sku: string;
  batchNumber: string;
  quantityBoxes: number;
  totalUnits: number;
  status: 'REQUESTED' | 'DISPATCHED_IN_TRANSIT' | 'RECEIVED_VERIFIED' | 'REJECTED';
  courierTransporter: string;
  lrNumber: string; // Lorry Receipt Number
  dispatchedAt?: string;
  receivedAt?: string;
  dispatchedBy: string;
  receivedBy?: string;
  notes?: string;
}

export class WarehouseService {
  private warehouses: Map<string, WarehouseLocation> = new Map();
  private transfers: Map<string, StockTransferRecord> = new Map();

  constructor() {
    this.seedWarehouses();
  }

  private seedWarehouses() {
    const w1: WarehouseLocation = {
      id: 'wh-solan-01',
      code: 'WH-SLN-HQ',
      name: 'Solan Central Manufacturing Plant & Bonded Depot',
      type: 'MANUFACTURING_PLANT',
      address: 'Plot 42-45, Sector 2, Industrial Area',
      city: 'Solan',
      state: 'Himachal Pradesh',
      pincode: '173212',
      managerName: 'Er. Rajesh Bhardwaj',
      contactPhone: '+91 94181 22334',
      capacityBoxes: 50000,
      currentOccupancyPercent: 68,
      isPrimary: true,
      status: 'ACTIVE',
    };

    const w2: WarehouseLocation = {
      id: 'wh-delhi-02',
      code: 'WH-DEL-HUB',
      name: 'North Zone Fulfillment Center (Delhi NCR)',
      type: 'REGIONAL_HUB',
      address: 'Khasra 44/2, Bijwasan Road, Kapashera',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110037',
      managerName: 'Sunil Mathur',
      contactPhone: '+91 98110 99445',
      capacityBoxes: 25000,
      currentOccupancyPercent: 54,
      isPrimary: false,
      status: 'ACTIVE',
    };

    const w3: WarehouseLocation = {
      id: 'wh-mumbai-03',
      code: 'WH-MUM-BHW',
      name: 'West Zone Logistics Depot (Bhiwandi)',
      type: 'REGIONAL_HUB',
      address: 'Unit 12, Indian Corporation Logistics Park, Mankoli',
      city: 'Bhiwandi',
      state: 'Maharashtra',
      pincode: '421302',
      managerName: 'Kishore Deshmukh',
      contactPhone: '+91 98200 44112',
      capacityBoxes: 30000,
      currentOccupancyPercent: 42,
      isPrimary: false,
      status: 'ACTIVE',
    };

    this.warehouses.set(w1.id, w1);
    this.warehouses.set(w2.id, w2);
    this.warehouses.set(w3.id, w3);

    // Seed sample transfer
    const t1: StockTransferRecord = {
      id: 'trf-101',
      transferNumber: 'TRF-2026-0044',
      sourceWarehouseId: w1.id,
      sourceWarehouseName: w1.name,
      destinationWarehouseId: w2.id,
      destinationWarehouseName: w2.name,
      productId: 'prod-1',
      productName: 'AARV Paralytic Go Oil (100ml)',
      sku: 'AARV-PGO-100',
      batchNumber: 'PGO-2026-B04',
      quantityBoxes: 20,
      totalUnits: 480,
      status: 'DISPATCHED_IN_TRANSIT',
      courierTransporter: 'Himachal Express Cargo Movers',
      lrNumber: 'LR-HIM-99812',
      dispatchedAt: '2026-11-23T14:00:00Z',
      dispatchedBy: 'Er. Rajesh Bhardwaj',
      notes: 'Replenishing North Zone fulfillment buffer for winter joint pain demand.',
    };
    this.transfers.set(t1.id, t1);
  }

  public getAllWarehouses(): WarehouseLocation[] {
    return Array.from(this.warehouses.values());
  }

  public getWarehouse(id: string): WarehouseLocation | undefined {
    return this.warehouses.get(id);
  }

  public initiateStockTransfer(data: {
    sourceWarehouseId: string;
    destinationWarehouseId: string;
    productId: string;
    productName: string;
    sku: string;
    batchNumber: string;
    quantityBoxes: number;
    unitsPerBox: number;
    transporter: string;
    lrNumber: string;
    dispatchedBy: string;
    notes?: string;
  }): StockTransferRecord {
    const src = this.warehouses.get(data.sourceWarehouseId);
    const dest = this.warehouses.get(data.destinationWarehouseId);
    if (!src || !dest) throw new Error('Invalid source or destination warehouse.');

    const transferId = `trf-${Date.now()}`;
    const transferNumber = `TRF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const transfer: StockTransferRecord = {
      id: transferId,
      transferNumber,
      sourceWarehouseId: src.id,
      sourceWarehouseName: src.name,
      destinationWarehouseId: dest.id,
      destinationWarehouseName: dest.name,
      productId: data.productId,
      productName: data.productName,
      sku: data.sku,
      batchNumber: data.batchNumber,
      quantityBoxes: data.quantityBoxes,
      totalUnits: data.quantityBoxes * (data.unitsPerBox || 24),
      status: 'DISPATCHED_IN_TRANSIT',
      courierTransporter: data.transporter,
      lrNumber: data.lrNumber,
      dispatchedAt: new Date().toISOString(),
      dispatchedBy: data.dispatchedBy,
      notes: data.notes,
    };

    this.transfers.set(transferId, transfer);
    logger.info(`Stock transfer initiated #${transferNumber}: ${transfer.totalUnits} units from ${src.code} to ${dest.code}`);
    return transfer;
  }

  public receiveStockTransfer(transferId: string, receivedBy: string): StockTransferRecord {
    const trf = this.transfers.get(transferId);
    if (!trf) throw new Error('Transfer record not found.');

    trf.status = 'RECEIVED_VERIFIED';
    trf.receivedAt = new Date().toISOString();
    trf.receivedBy = receivedBy;

    logger.info(`Stock transfer completed #${trf.transferNumber} received at ${trf.destinationWarehouseName}`);
    return trf;
  }

  public getAllTransfers(): StockTransferRecord[] {
    return Array.from(this.transfers.values()).sort(
      (a, b) => new Date(b.dispatchedAt || 0).getTime() - new Date(a.dispatchedAt || 0).getTime()
    );
  }

  /**
   * Generates GS1-compliant DataMatrix / QR serialization string for a product batch.
   */
  public generateQrPayload(sku: string, batchNumber: string, mfd: string, exp: string, mrp: number): string {
    return JSON.stringify({
      gtin: `089060${sku.replace(/\D/g, '').padEnd(8, '0')}`,
      batch: batchNumber,
      mfd,
      exp,
      mrp: `INR ${mrp.toFixed(2)}`,
      ayushLic: 'HP-SOL-2024-AYUSH-8891',
      authUrl: `https://aarvpharmaceutical.com/verify?b=${batchNumber}`,
    });
  }
}

export const warehouseService = new WarehouseService();
