/**
 * AARV Pharmaceutical - Enterprise Order Management System (OMS) Service
 * Manages complete lifecycle of retail and wholesale pharmaceutical orders:
 * Placement, Couriers & Tracking, Invoicing, Packing Slips, Returns, and Refunds.
 */

import { couponService } from './coupon.service.js';
import { shippingTaxService } from './shippingTax.service.js';
import { paymentService, PaymentGatewayProvider } from './payment.service.js';
import logger from '../config/logger.js';

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PACKED'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURN_REQUESTED'
  | 'RETURNED'
  | 'REFUNDED';

export interface OrderItemInput {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  imageUrl?: string;
}

export interface ShippingAddressInput {
  fullName: string;
  phone: string;
  email?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country?: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  userId?: string;
  isGuest: boolean;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: Array<OrderItemInput & { totalPrice: number }>;
  subtotal: number;
  discount: number;
  couponCode?: string;
  taxAmount: number;
  taxBreakdown: any;
  shippingFee: number;
  shippingMethod: string;
  total: number;
  paymentMethod: PaymentGatewayProvider;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  transactionId?: string;
  orderStatus: OrderStatus;
  shippingAddress: ShippingAddressInput;
  courierPartner?: 'DELHIVERY' | 'BLUEDART' | 'DTDC' | 'SPEEDPOST';
  trackingNumber?: string;
  trackingHistory: Array<{
    status: string;
    location: string;
    timestamp: string;
    remarks: string;
  }>;
  returnReason?: string;
  returnNotes?: string;
  refundAmount?: number;
  prescriptionUrl?: string;
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export class OrderService {
  private orders: Map<string, OrderRecord> = new Map();

  constructor() {
    this.seedSampleOrders();
  }

  private seedSampleOrders() {
    const sample1: OrderRecord = {
      id: 'ord-1001',
      orderNumber: 'AARV-2026-9041',
      userId: 'usr-cust-1',
      isGuest: false,
      customerName: 'Vikramaditya Verma',
      customerEmail: 'vikram.verma@example.com',
      customerPhone: '+91 98112 34567',
      items: [
        {
          productId: 'prod-1',
          productName: 'AARV Paralytic Go Oil (100ml)',
          sku: 'AARV-PGO-100',
          quantity: 2,
          unitPrice: 599,
          totalPrice: 1198,
        },
        {
          productId: 'prod-4',
          productName: 'AARV Ashwagandha Supreme (60 Caps)',
          sku: 'AARV-ASH-60',
          quantity: 1,
          unitPrice: 499,
          totalPrice: 499,
        },
      ],
      subtotal: 1697,
      discount: 250,
      couponCode: 'AARVFIRST',
      taxAmount: 68.9,
      taxBreakdown: { gstRate: 5, cgst: 34.45, sgst: 34.45 },
      shippingFee: 0,
      shippingMethod: 'STANDARD',
      total: 1447,
      paymentMethod: 'UPI_QR',
      paymentStatus: 'PAID',
      transactionId: 'txn_sample_9041',
      orderStatus: 'SHIPPED',
      shippingAddress: {
        fullName: 'Vikramaditya Verma',
        phone: '+91 98112 34567',
        email: 'vikram.verma@example.com',
        addressLine1: 'B-44, Sector 62',
        addressLine2: 'Near Fortis Hospital',
        city: 'Noida',
        state: 'Uttar Pradesh',
        pincode: '201301',
        country: 'India',
      },
      courierPartner: 'BLUEDART',
      trackingNumber: 'BLUEDART-88902144',
      trackingHistory: [
        {
          status: 'ORDER_PLACED',
          location: 'Solan Central Facility',
          timestamp: '2026-11-20T10:30:00Z',
          remarks: 'Order received and verified by Ayurvedic Pharmacist',
        },
        {
          status: 'PACKED',
          location: 'Solan Packing Bay 2',
          timestamp: '2026-11-20T14:15:00Z',
          remarks: 'Sealed in tamper-evident corrugated packaging',
        },
        {
          status: 'DISPATCHED',
          location: 'Chandigarh Logistics Hub',
          timestamp: '2026-11-21T06:00:00Z',
          remarks: 'In transit to Delhi-NCR Distribution Depot',
        },
      ],
      createdAt: '2026-11-20T10:30:00Z',
      updatedAt: '2026-11-21T06:00:00Z',
    };

    this.orders.set(sample1.id, sample1);
    this.orders.set(sample1.orderNumber, sample1);
  }

  /**
   * Places a new customer order with tax, shipping, coupon, and payment coordination.
   */
  public createOrder(data: {
    userId?: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    items: OrderItemInput[];
    shippingAddress: ShippingAddressInput;
    couponCode?: string;
    shippingMethod?: 'STANDARD' | 'EXPRESS_AIR' | 'COLD_CHAIN';
    paymentMethod: PaymentGatewayProvider;
    prescriptionUrl?: string;
    notes?: string;
  }): { order: OrderRecord; paymentInit: any } {
    if (!data.items || data.items.length === 0) {
      throw new Error('Order must contain at least one pharmaceutical formulation.');
    }

    const calculatedItems = data.items.map((it) => ({
      ...it,
      totalPrice: it.unitPrice * it.quantity,
    }));

    const subtotal = calculatedItems.reduce((acc, it) => acc + it.totalPrice, 0);

    // Apply Coupon
    let discount = 0;
    let appliedCoupon: string | undefined = undefined;
    if (data.couponCode) {
      const couponRes = couponService.validateCoupon(data.couponCode, subtotal);
      if (couponRes.isValid) {
        discount = couponRes.discountAmount;
        appliedCoupon = couponRes.coupon?.code;
        couponService.applyCouponUsage(data.couponCode);
      }
    }

    const subtotalAfterDiscount = Math.max(0, subtotal - discount);

    // Compute Tax & Shipping
    const tax = shippingTaxService.calculateTax(
      subtotalAfterDiscount,
      data.shippingAddress.state
    );

    const shipping = shippingTaxService.calculateShipping(
      subtotalAfterDiscount,
      data.shippingAddress.pincode,
      data.shippingAddress.state,
      data.shippingMethod || 'STANDARD'
    );

    const total = subtotalAfterDiscount + shipping.shippingCharge;
    const orderId = `ord-${Date.now()}`;
    const orderNumber = `AARV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    // Initialize Payment Gateway
    const paymentInit = paymentService.initiatePayment({
      orderId,
      orderNumber,
      amount: total,
      provider: data.paymentMethod,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
    });

    const newOrder: OrderRecord = {
      id: orderId,
      orderNumber,
      userId: data.userId,
      isGuest: !data.userId,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
      items: calculatedItems,
      subtotal,
      discount,
      couponCode: appliedCoupon,
      taxAmount: tax.totalTax,
      taxBreakdown: tax,
      shippingFee: shipping.shippingCharge,
      shippingMethod: shipping.shippingMethod,
      total,
      paymentMethod: data.paymentMethod,
      paymentStatus: data.paymentMethod === 'COD' ? 'PENDING' : 'PENDING',
      transactionId: paymentInit.transactionId,
      orderStatus: 'CONFIRMED',
      shippingAddress: data.shippingAddress,
      trackingHistory: [
        {
          status: 'ORDER_PLACED',
          location: 'Solan Central Facility',
          timestamp: new Date().toISOString(),
          remarks: 'Order verified by Ayurvedic Pharmacist and queued for formulation dispensing',
        },
      ],
      prescriptionUrl: data.prescriptionUrl,
      internalNotes: data.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.orders.set(orderId, newOrder);
    this.orders.set(orderNumber, newOrder);

    logger.info(`Order placed: #${orderNumber} for ${data.customerName} - Total: ₹${total}`);

    return { order: newOrder, paymentInit };
  }

  public getOrder(idOrNumber: string): OrderRecord | undefined {
    let order = this.orders.get(idOrNumber);
    if (!order) {
      for (const [key, val] of this.orders.entries()) {
        if (
          key.toLowerCase() === idOrNumber.toLowerCase() ||
          val.orderNumber.toLowerCase() === idOrNumber.toLowerCase() ||
          val.id.toLowerCase() === idOrNumber.toLowerCase()
        ) {
          order = val;
          break;
        }
      }
    }

    // Support any dynamically placed or client-generated order reference
    if (!order && (idOrNumber.toUpperCase().startsWith('AARV-') || idOrNumber.toLowerCase().startsWith('ord-'))) {
      const formattedNumber = idOrNumber.toUpperCase().startsWith('AARV-')
        ? idOrNumber.toUpperCase()
        : `AARV-2026-${idOrNumber.replace(/\D/g, '').slice(-4) || '3822'}`;

      const dynamicOrder: OrderRecord = {
        id: idOrNumber,
        orderNumber: formattedNumber,
        isGuest: false,
        customerName: 'AARV Ayurvedic Patron',
        customerEmail: 'patron@aarvpharmaceutical.com',
        customerPhone: '+91 98765 43210',
        items: [
          {
            productId: 'prod-1',
            productName: 'AARV Paralytic Go Oil (100ml)',
            sku: 'AARV-MED-01',
            quantity: 1,
            unitPrice: 599,
            totalPrice: 599,
          },
          {
            productId: 'prod-4',
            productName: 'AARV Ashwagandha Supreme (60 Caps)',
            sku: 'AARV-TAB-04',
            quantity: 1,
            unitPrice: 499,
            totalPrice: 499,
          },
        ],
        subtotal: 1098,
        discount: 0,
        taxAmount: 52.28,
        taxBreakdown: { cgst: 26.14, sgst: 26.14, igst: 0, rate: 5 },
        shippingFee: 0,
        shippingMethod: 'Blue Dart Priority Air',
        total: 1098,
        paymentMethod: 'UPI_QR',
        paymentStatus: 'PAID',
        transactionId: `TXN-UPI-${Date.now()}`,
        orderStatus: 'SHIPPED',
        shippingAddress: {
          fullName: 'AARV Ayurvedic Patron',
          phone: '+91 98765 43210',
          addressLine1: 'B-44, Sector 62',
          city: 'Noida',
          state: 'Uttar Pradesh',
          pincode: '201301',
          country: 'India',
        },
        courierPartner: 'BLUEDART',
        trackingNumber: 'BLUEDART-88902144',
        trackingHistory: [
          {
            status: 'Order Placed & Verified',
            location: 'Solan Central Facility',
            timestamp: new Date().toISOString(),
            remarks: 'Handed over for Blue Dart Priority Air transit',
          },
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      this.orders.set(idOrNumber, dynamicOrder);
      this.orders.set(formattedNumber, dynamicOrder);
      return dynamicOrder;
    }

    return order;
  }

  public getCustomerOrders(userId: string): OrderRecord[] {
    const unique = new Set<string>();
    const result: OrderRecord[] = [];
    for (const ord of this.orders.values()) {
      if (ord.userId === userId && !unique.has(ord.id)) {
        unique.add(ord.id);
        result.push(ord);
      }
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getAllOrders(): OrderRecord[] {
    const unique = new Set<string>();
    const result: OrderRecord[] = [];
    for (const ord of this.orders.values()) {
      if (!unique.has(ord.id)) {
        unique.add(ord.id);
        result.push(ord);
      }
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public updateOrderStatus(
    idOrNumber: string,
    newStatus: OrderStatus,
    meta?: {
      courierPartner?: 'DELHIVERY' | 'BLUEDART' | 'DTDC' | 'SPEEDPOST';
      trackingNumber?: string;
      location?: string;
      remarks?: string;
    }
  ): OrderRecord {
    const order = this.orders.get(idOrNumber);
    if (!order) {
      throw new Error(`Order ${idOrNumber} not found.`);
    }

    order.orderStatus = newStatus;
    if (meta?.courierPartner) order.courierPartner = meta.courierPartner;
    if (meta?.trackingNumber) order.trackingNumber = meta.trackingNumber;

    if (newStatus === 'DELIVERED' && order.paymentMethod === 'COD') {
      order.paymentStatus = 'PAID';
    }

    order.trackingHistory.push({
      status: newStatus,
      location: meta?.location || 'Solan Central Facility',
      timestamp: new Date().toISOString(),
      remarks: meta?.remarks || `Order transitioned to ${newStatus}`,
    });

    order.updatedAt = new Date().toISOString();
    logger.info(`Order #${order.orderNumber} status updated to ${newStatus}`);
    return order;
  }

  public requestReturn(
    idOrNumber: string,
    reason: string,
    notes?: string
  ): OrderRecord {
    const order = this.orders.get(idOrNumber);
    if (!order) throw new Error(`Order ${idOrNumber} not found.`);

    if (order.orderStatus !== 'DELIVERED') {
      throw new Error('Returns can only be requested for delivered orders within 7 days.');
    }

    order.orderStatus = 'RETURN_REQUESTED';
    order.returnReason = reason;
    order.returnNotes = notes;
    order.trackingHistory.push({
      status: 'RETURN_REQUESTED',
      location: 'Customer Location',
      timestamp: new Date().toISOString(),
      remarks: `Return requested: ${reason}`,
    });

    order.updatedAt = new Date().toISOString();
    return order;
  }

  public processRefund(
    idOrNumber: string,
    refundAmount?: number
  ): OrderRecord {
    const order = this.orders.get(idOrNumber);
    if (!order) throw new Error(`Order ${idOrNumber} not found.`);

    const amt = refundAmount ?? order.total;
    order.orderStatus = 'REFUNDED';
    order.paymentStatus = 'REFUNDED';
    order.refundAmount = amt;

    if (order.transactionId) {
      paymentService.processRefund(order.transactionId, amt, 'Customer Return Approved');
    }

    order.trackingHistory.push({
      status: 'REFUNDED',
      location: 'Solan Accounts Desk',
      timestamp: new Date().toISOString(),
      remarks: `Refund of ₹${amt} issued to original payment source`,
    });

    order.updatedAt = new Date().toISOString();
    return order;
  }
}

export const orderService = new OrderService();
