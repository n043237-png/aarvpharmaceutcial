/**
 * AARV Pharmaceutical - Dedicated Dealer Portal Service
 * Powers B2B Wholesale operations: Tiered wholesale pricing, Credit limits,
 * Bulk ordering matrix, Ledger & Outstanding payments, and Marketing assets.
 */

import logger from '../config/logger.js';

export type DealerTier = 'SILVER' | 'GOLD' | 'PLATINUM';

export interface DealerProfile {
  id: string;
  dealerCode: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  gstNumber: string;
  drugLicenseNumber: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  tier: DealerTier;
  discountMarginPercent: number; // Silver: 25%, Gold: 35%, Platinum: 45%
  creditLimit: number;
  outstandingBalance: number;
  creditDays: number;
  status: 'ACTIVE' | 'PENDING' | 'SUSPENDED';
  distributorId?: string;
  joinedAt: string;
}

export interface DealerBulkOrder {
  id: string;
  orderNumber: string;
  dealerId: string;
  items: Array<{
    productId: string;
    productName: string;
    sku: string;
    boxCount: number; // e.g. Master Carton of 24 units
    unitsPerBox: number;
    totalUnits: number;
    mrpPerUnit: number;
    wholesaleRatePerUnit: number;
    totalAmount: number;
  }>;
  totalBoxes: number;
  totalUnits: number;
  subtotal: number;
  gstAmount: number;
  grandTotal: number;
  paymentMode: 'CREDIT_LIMIT' | 'NEFT_RTGS' | 'CHEQUE' | 'ADVANCE_UPI';
  status: 'PENDING_APPROVAL' | 'APPROVED' | 'DISPATCHED' | 'DELIVERED' | 'CANCELLED';
  dispatchedWarehouse: string;
  invoiceNumber?: string;
  createdAt: string;
}

export interface MarketingCollateral {
  id: string;
  title: string;
  category: 'VISUAL_AID' | 'PRICE_LIST' | 'CERTIFICATE' | 'BANNER' | 'PRODUCT_LEAFLET';
  format: 'PDF' | 'ZIP' | 'IMAGE';
  fileSize: string;
  downloadUrl: string;
  description: string;
  lastUpdated: string;
}

export class DealerService {
  private dealers: Map<string, DealerProfile> = new Map();
  private bulkOrders: Map<string, DealerBulkOrder> = new Map();
  private collaterals: MarketingCollateral[] = [];

  constructor() {
    this.seedDefaultDealers();
  }

  private seedDefaultDealers() {
    const dealer1: DealerProfile = {
      id: 'dlr-101',
      dealerCode: 'DLR-HP-001',
      companyName: 'Himalayan Ayur Medicos & Stockists',
      contactPerson: 'Rajeev Singhania',
      email: 'dealer@aarvpharmaceutical.com',
      phone: '+91 94180 55432',
      gstNumber: '02AABCS8891H1Z2',
      drugLicenseNumber: 'HP-SOL-2024-DLR-1092',
      address: 'Shop 14-16, Medical Complex, The Mall',
      city: 'Solan',
      state: 'Himachal Pradesh',
      pincode: '173212',
      tier: 'PLATINUM',
      discountMarginPercent: 45,
      creditLimit: 500000,
      outstandingBalance: 124500,
      creditDays: 30,
      status: 'ACTIVE',
      distributorId: 'dist-north-1',
      joinedAt: '2024-03-15T00:00:00Z',
    };

    const dealer2: DealerProfile = {
      id: 'dlr-102',
      dealerCode: 'DLR-DL-004',
      companyName: 'Capital Pharma Distributors & Retailers',
      contactPerson: 'Sandeep Malhotra',
      email: 'sandeep@capitalpharma.com',
      phone: '+91 98101 22334',
      gstNumber: '07AAACC4455P1Z9',
      drugLicenseNumber: 'DL-WZ-2023-AYU-4410',
      address: 'Plot 102, Bhagirath Palace, Chandni Chowk',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110006',
      tier: 'GOLD',
      discountMarginPercent: 35,
      creditLimit: 300000,
      outstandingBalance: 65000,
      creditDays: 21,
      status: 'ACTIVE',
      distributorId: 'dist-north-1',
      joinedAt: '2024-08-10T00:00:00Z',
    };

    this.dealers.set(dealer1.id, dealer1);
    this.dealers.set(dealer1.email, dealer1);
    this.dealers.set(dealer2.id, dealer2);
    this.dealers.set(dealer2.email, dealer2);

    this.collaterals = [
      {
        id: 'col-1',
        title: 'AARV Master Product Catalogue & Dosage Handbook 2026',
        category: 'VISUAL_AID',
        format: 'PDF',
        fileSize: '14.2 MB',
        downloadUrl: '/storage/uploads/catalogues/aarv-master-catalogue-2026.pdf',
        description: 'Complete 48-page glossy product manual with clinical trials, botanical dosages, and MRP matrices.',
        lastUpdated: '15 Nov 2026',
      },
      {
        id: 'col-2',
        title: 'Wholesale B2B Rate Contract & Trade Scheme Sheet (Q4 2026)',
        category: 'PRICE_LIST',
        format: 'PDF',
        fileSize: '1.8 MB',
        downloadUrl: '/storage/uploads/catalogues/aarv-wholesale-rate-q4.pdf',
        description: 'Authorized dealer net billing prices, GST slabs, and bonus trade offers (e.g. 10+1 free).',
        lastUpdated: '01 Nov 2026',
      },
      {
        id: 'col-3',
        title: 'WHO-GMP & Ministry of AYUSH Manufacturing Approvals',
        category: 'CERTIFICATE',
        format: 'PDF',
        fileSize: '3.4 MB',
        downloadUrl: '/storage/uploads/certificates/gmp-ayush-combined.pdf',
        description: 'Certified regulatory documentation required for hospital tenders and state drug procurement.',
        lastUpdated: '10 Oct 2026',
      },
      {
        id: 'col-4',
        title: 'Doctor Clinic Visual Aid & Mechanism of Action Banners',
        category: 'BANNER',
        format: 'ZIP',
        fileSize: '28.5 MB',
        downloadUrl: '/storage/uploads/catalogues/doctor-clinic-visual-aids.zip',
        description: 'High-resolution laminated counter display stands and medical representative flip charts.',
        lastUpdated: '20 Oct 2026',
      },
    ];

    // Seed sample bulk order
    const order1: DealerBulkOrder = {
      id: 'blk-ord-1',
      orderNumber: 'AARV-B2B-2026-081',
      dealerId: dealer1.id,
      items: [
        {
          productId: 'prod-1',
          productName: 'AARV Paralytic Go Oil (100ml)',
          sku: 'AARV-PGO-100',
          boxCount: 5,
          unitsPerBox: 24,
          totalUnits: 120,
          mrpPerUnit: 599,
          wholesaleRatePerUnit: 329.45, // 45% Platinum discount
          totalAmount: 39534,
        },
        {
          productId: 'prod-4',
          productName: 'AARV Ashwagandha Supreme (60 Caps)',
          sku: 'AARV-ASH-60',
          boxCount: 4,
          unitsPerBox: 24,
          totalUnits: 96,
          mrpPerUnit: 499,
          wholesaleRatePerUnit: 274.45,
          totalAmount: 26347.2,
        },
      ],
      totalBoxes: 9,
      totalUnits: 216,
      subtotal: 65881.2,
      gstAmount: 3294.06,
      grandTotal: 69175.26,
      paymentMode: 'CREDIT_LIMIT',
      status: 'DISPATCHED',
      dispatchedWarehouse: 'Central Solan Finished Goods Warehouse',
      invoiceNumber: 'INV-B2B-2026-081',
      createdAt: '2026-11-21T09:00:00Z',
    };
    this.bulkOrders.set(order1.id, order1);
  }

  public getDealerByEmail(email: string): DealerProfile | undefined {
    return this.dealers.get(email.toLowerCase().trim());
  }

  public getDealerById(id: string): DealerProfile | undefined {
    return this.dealers.get(id);
  }

  public getAllDealers(): DealerProfile[] {
    const list = Array.from(this.dealers.values());
    const unique = new Map<string, DealerProfile>();
    list.forEach((d) => unique.set(d.id, d));
    return Array.from(unique.values());
  }

  public calculateWholesalePrice(mrp: number, tier: DealerTier): number {
    let discount = 25;
    if (tier === 'GOLD') discount = 35;
    if (tier === 'PLATINUM') discount = 45;
    return Math.round(mrp * (1 - discount / 100) * 100) / 100;
  }

  public createBulkOrder(data: {
    dealerId: string;
    items: Array<{
      productId: string;
      productName: string;
      sku: string;
      boxCount: number;
      unitsPerBox: number;
      mrpPerUnit: number;
    }>;
    paymentMode: DealerBulkOrder['paymentMode'];
    notes?: string;
  }): DealerBulkOrder {
    const dealer = this.dealers.get(data.dealerId);
    if (!dealer) throw new Error('Dealer not found.');

    const calculatedItems = data.items.map((it) => {
      const wholesaleRate = this.calculateWholesalePrice(it.mrpPerUnit, dealer.tier);
      const totalUnits = it.boxCount * it.unitsPerBox;
      return {
        ...it,
        totalUnits,
        wholesaleRatePerUnit: wholesaleRate,
        totalAmount: Math.round(wholesaleRate * totalUnits * 100) / 100,
      };
    });

    const subtotal = calculatedItems.reduce((acc, it) => acc + it.totalAmount, 0);
    const gstAmount = Math.round(subtotal * 0.05 * 100) / 100; // 5% Ayush GST
    const grandTotal = Math.round((subtotal + gstAmount) * 100) / 100;

    // Credit limit check
    if (data.paymentMode === 'CREDIT_LIMIT') {
      const availableCredit = dealer.creditLimit - dealer.outstandingBalance;
      if (grandTotal > availableCredit) {
        throw new Error(
          `Insufficient credit limit. Order Total: ₹${grandTotal}, Available Credit: ₹${availableCredit}. Please settle pending invoices or choose Advance RTGS.`
        );
      }
      dealer.outstandingBalance += grandTotal;
    }

    const orderId = `blk-ord-${Date.now()}`;
    const orderNumber = `AARV-B2B-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;

    const bulkOrder: DealerBulkOrder = {
      id: orderId,
      orderNumber,
      dealerId: dealer.id,
      items: calculatedItems,
      totalBoxes: calculatedItems.reduce((acc, it) => acc + it.boxCount, 0),
      totalUnits: calculatedItems.reduce((acc, it) => acc + it.totalUnits, 0),
      subtotal,
      gstAmount,
      grandTotal,
      paymentMode: data.paymentMode,
      status: 'APPROVED',
      dispatchedWarehouse: 'Central Solan Finished Goods Warehouse',
      invoiceNumber: `INV-B2B-${orderNumber.replace('AARV-B2B-', '')}`,
      createdAt: new Date().toISOString(),
    };

    this.bulkOrders.set(orderId, bulkOrder);
    logger.info(`Dealer bulk order created #${orderNumber} for ${dealer.companyName} - Total: ₹${grandTotal}`);
    return bulkOrder;
  }

  public getDealerOrders(dealerId: string): DealerBulkOrder[] {
    return Array.from(this.bulkOrders.values())
      .filter((o) => o.dealerId === dealerId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getMarketingCollaterals(): MarketingCollateral[] {
    return this.collaterals;
  }
}

export const dealerService = new DealerService();
