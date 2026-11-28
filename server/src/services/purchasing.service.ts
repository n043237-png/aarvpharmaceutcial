/**
 * AARV Pharmaceutical - ERP Purchasing & Raw Material Supplier Service
 * Manages botanical herb vendors, packaging suppliers, Purchase Orders (PO),
 * and Goods Receipt Notes (GRN) with Certificate of Analysis (CoA) checks.
 */

import logger from '../config/logger.js';

export interface VendorSupplier {
  id: string;
  code: string;
  name: string;
  category: 'RAW_BOTANICALS' | 'PRIMARY_PACKAGING' | 'SECONDARY_PACKAGING' | 'EXCIPIENTS' | 'LAB_REAGENTS';
  contactPerson: string;
  email: string;
  phone: string;
  gstNumber: string;
  address: string;
  city: string;
  state: string;
  rating: number; // 1 to 5
  paymentTerms: string; // 'Net 30', 'Advance 50%', 'On Delivery'
  status: 'ACTIVE' | 'AUDIT_PENDING' | 'BLACKLISTED';
}

export interface PurchaseOrderRecord {
  id: string;
  poNumber: string;
  vendorId: string;
  vendorName: string;
  items: Array<{
    itemDescription: string;
    botanicalName?: string;
    gradeSpecification: string;
    quantityKgOrUnits: number;
    unitPrice: number;
    totalAmount: number;
  }>;
  subtotal: number;
  gstAmount: number;
  grandTotal: number;
  orderDate: string;
  expectedDeliveryDate: string;
  status: 'DRAFT' | 'ISSUED' | 'PARTIALLY_RECEIVED' | 'COMPLETED' | 'CANCELLED';
  qualityClearanceApproved?: boolean;
  coaUrl?: string; // Certificate of Analysis local path
  grnNumber?: string;
  notes?: string;
}

export class PurchasingService {
  private vendors: Map<string, VendorSupplier> = new Map();
  private purchaseOrders: Map<string, PurchaseOrderRecord> = new Map();

  constructor() {
    this.seedVendorsAndPOs();
  }

  private seedVendorsAndPOs() {
    const v1: VendorSupplier = {
      id: 'vnd-101',
      code: 'VND-BOT-01',
      name: 'Shekhawati Herbal Agro Farms & Gatherers',
      category: 'RAW_BOTANICALS',
      contactPerson: 'Kailash Choudhary',
      email: 'procurement@shekhawatiherbs.com',
      phone: '+91 94140 33211',
      gstNumber: '08AAAFS1122K1Z5',
      address: 'Village Mandawa Road, Post Bagar',
      city: 'Jhunjhunu',
      state: 'Rajasthan',
      rating: 4.9,
      paymentTerms: 'Net 30',
      status: 'ACTIVE',
    };

    const v2: VendorSupplier = {
      id: 'vnd-102',
      code: 'VND-PKG-02',
      name: 'Hindustan Amber Glass & Polymer Containers',
      category: 'PRIMARY_PACKAGING',
      contactPerson: 'Deepak Saxena',
      email: 'sales@hindustanglass.in',
      phone: '+91 98190 77412',
      gstNumber: '27AAACH8844M1Z2',
      address: 'Plot 15, MIDC Industrial Estate, Pawne',
      city: 'Navi Mumbai',
      state: 'Maharashtra',
      rating: 4.7,
      paymentTerms: 'Net 45',
      status: 'ACTIVE',
    };

    this.vendors.set(v1.id, v1);
    this.vendors.set(v2.id, v2);

    const po1: PurchaseOrderRecord = {
      id: 'po-1001',
      poNumber: 'PO-2026-1102',
      vendorId: v1.id,
      vendorName: v1.name,
      items: [
        {
          itemDescription: 'Nagori Ashwagandha Dried Roots (Grade AAA)',
          botanicalName: 'Withania somnifera',
          gradeSpecification: 'Min 5.2% Total Withanolides, Heavy Metal Passed',
          quantityKgOrUnits: 1500,
          unitPrice: 380,
          totalAmount: 570000,
        },
        {
          itemDescription: 'Wildcrafted Shuddha Guggulu Gum Resin',
          botanicalName: 'Commiphora mukul',
          gradeSpecification: 'Ayurvedic Pharmacopoeia of India (API) Standard',
          quantityKgOrUnits: 600,
          unitPrice: 650,
          totalAmount: 390000,
        },
      ],
      subtotal: 960000,
      gstAmount: 48000, // 5% agricultural raw botanical GST
      grandTotal: 1008000,
      orderDate: '2026-11-10T10:00:00Z',
      expectedDeliveryDate: '2026-11-28T00:00:00Z',
      status: 'COMPLETED',
      qualityClearanceApproved: true,
      coaUrl: '/storage/uploads/lab_reports/coa-nagori-ashwa-batch88.pdf',
      grnNumber: 'GRN-SLN-2026-0419',
      notes: 'Passed microbiological testing & pesticide residue clearance at Solan QC Lab.',
    };

    this.purchaseOrders.set(po1.id, po1);
  }

  public getAllVendors(): VendorSupplier[] {
    return Array.from(this.vendors.values());
  }

  public getAllPurchaseOrders(): PurchaseOrderRecord[] {
    return Array.from(this.purchaseOrders.values()).sort(
      (a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
    );
  }

  public createPurchaseOrder(data: {
    vendorId: string;
    items: PurchaseOrderRecord['items'];
    expectedDeliveryDate: string;
    notes?: string;
  }): PurchaseOrderRecord {
    const vendor = this.vendors.get(data.vendorId);
    if (!vendor) throw new Error('Vendor not found.');

    const subtotal = data.items.reduce((acc, it) => acc + it.totalAmount, 0);
    const gstAmount = Math.round(subtotal * 0.05 * 100) / 100;
    const grandTotal = Math.round((subtotal + gstAmount) * 100) / 100;

    const poId = `po-${Date.now()}`;
    const poNumber = `PO-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newPO: PurchaseOrderRecord = {
      id: poId,
      poNumber,
      vendorId: vendor.id,
      vendorName: vendor.name,
      items: data.items,
      subtotal,
      gstAmount,
      grandTotal,
      orderDate: new Date().toISOString(),
      expectedDeliveryDate: data.expectedDeliveryDate,
      status: 'ISSUED',
      notes: data.notes,
    };

    this.purchaseOrders.set(poId, newPO);
    logger.info(`Purchase order issued #${poNumber} to ${vendor.name} - Total: ₹${grandTotal}`);
    return newPO;
  }
}

export const purchasingService = new PurchasingService();
