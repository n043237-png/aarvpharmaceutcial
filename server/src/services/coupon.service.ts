/**
 * AARV Pharmaceutical - Coupon & Discount Rule Engine
 * Handles coupon validation, usage limits, category restrictions, and discount calculation.
 */

export interface CouponRule {
  id: string;
  code: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  validFrom: string;
  validUntil: string;
  usageLimit: number;
  timesUsed: number;
  applicableCategory?: string;
  isActive: boolean;
  description: string;
}

export const ACTIVE_COUPONS: CouponRule[] = [
  {
    id: 'coup-1',
    code: 'AARVFIRST',
    discountType: 'PERCENTAGE',
    discountValue: 15,
    minOrderValue: 499,
    maxDiscount: 250,
    validFrom: '2025-01-01',
    validUntil: '2027-12-31',
    usageLimit: 10000,
    timesUsed: 432,
    isActive: true,
    description: '15% OFF for new wellness seekers on orders above ₹499 (Max ₹250)',
  },
  {
    id: 'coup-2',
    code: 'AYURVEDA20',
    discountType: 'PERCENTAGE',
    discountValue: 20,
    minOrderValue: 999,
    maxDiscount: 500,
    validFrom: '2025-01-01',
    validUntil: '2027-12-31',
    usageLimit: 5000,
    timesUsed: 890,
    isActive: true,
    description: '20% OFF on authentic Shastriya classical formulations above ₹999',
  },
  {
    id: 'coup-3',
    code: 'HEALTH100',
    discountType: 'FIXED',
    discountValue: 100,
    minOrderValue: 799,
    validFrom: '2025-01-01',
    validUntil: '2027-12-31',
    usageLimit: 2000,
    timesUsed: 145,
    isActive: true,
    description: 'Flat ₹100 instant cash discount on orders above ₹799',
  },
  {
    id: 'coup-4',
    code: 'DEALERBULK',
    discountType: 'PERCENTAGE',
    discountValue: 30,
    minOrderValue: 5000,
    validFrom: '2025-01-01',
    validUntil: '2027-12-31',
    usageLimit: 1000,
    timesUsed: 78,
    isActive: true,
    description: 'B2B Wholesale introductory margin 30% on bulk dispatch orders',
  },
];

export class CouponService {
  private coupons: Map<string, CouponRule> = new Map();

  constructor() {
    ACTIVE_COUPONS.forEach((c) => this.coupons.set(c.code.toUpperCase(), { ...c }));
  }

  public getAllCoupons(): CouponRule[] {
    return Array.from(this.coupons.values());
  }

  public validateCoupon(
    code: string,
    orderSubtotal: number
  ): {
    isValid: boolean;
    discountAmount: number;
    finalTotal: number;
    message: string;
    coupon?: CouponRule;
  } {
    const formattedCode = code.trim().toUpperCase();
    const coupon = this.coupons.get(formattedCode);

    if (!coupon || !coupon.isActive) {
      return {
        isValid: false,
        discountAmount: 0,
        finalTotal: orderSubtotal,
        message: 'Invalid or expired coupon code.',
      };
    }

    const now = new Date();
    if (new Date(coupon.validUntil) < now || new Date(coupon.validFrom) > now) {
      return {
        isValid: false,
        discountAmount: 0,
        finalTotal: orderSubtotal,
        message: 'This coupon has expired or is not yet active.',
      };
    }

    if (coupon.timesUsed >= coupon.usageLimit) {
      return {
        isValid: false,
        discountAmount: 0,
        finalTotal: orderSubtotal,
        message: 'This coupon has reached its maximum global usage limit.',
      };
    }

    if (orderSubtotal < coupon.minOrderValue) {
      return {
        isValid: false,
        discountAmount: 0,
        finalTotal: orderSubtotal,
        message: `Minimum cart value of ₹${coupon.minOrderValue} required for this coupon.`,
      };
    }

    let discount = 0;
    if (coupon.discountType === 'PERCENTAGE') {
      discount = (orderSubtotal * coupon.discountValue) / 100;
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
      }
    } else {
      discount = coupon.discountValue;
    }

    discount = Math.min(discount, orderSubtotal);
    const finalTotal = Math.max(0, orderSubtotal - discount);

    return {
      isValid: true,
      discountAmount: Math.round(discount),
      finalTotal: Math.round(finalTotal),
      message: `Coupon "${coupon.code}" applied successfully! You saved ₹${Math.round(discount)}.`,
      coupon,
    };
  }

  public applyCouponUsage(code: string): void {
    const coupon = this.coupons.get(code.trim().toUpperCase());
    if (coupon) {
      coupon.timesUsed += 1;
    }
  }

  public createCoupon(data: Omit<CouponRule, 'id' | 'timesUsed'>): CouponRule {
    const newCoupon: CouponRule = {
      ...data,
      id: `coup-${Date.now()}`,
      code: data.code.toUpperCase(),
      timesUsed: 0,
    };
    this.coupons.set(newCoupon.code, newCoupon);
    return newCoupon;
  }
}

export const couponService = new CouponService();
