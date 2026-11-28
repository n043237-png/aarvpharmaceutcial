/**
 * AARV Pharmaceutical - GST & Shipping Rate Calculation Service
 * Complies with Indian Goods and Services Tax (GST) for Ayurvedic Formulations (HSN 30049011)
 * and dynamic delivery zone charge calculations.
 */

export interface TaxBreakdown {
  hsnCode: string;
  gstRate: number; // e.g. 5% for classical Ayurvedic medicines
  taxableAmount: number;
  isInterState: boolean;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
}

export interface ShippingRateResult {
  shippingCharge: number;
  shippingMethod: 'STANDARD' | 'EXPRESS_AIR' | 'COLD_CHAIN';
  isFreeShipping: boolean;
  estimatedDeliveryDays: string;
  zone: 'NORTH_ZONE' | 'WEST_ZONE' | 'SOUTH_ZONE' | 'EAST_ZONE' | 'REMOTE_HILLS';
}

export class ShippingTaxService {
  // AARV manufacturing facility state: Himachal Pradesh (State Code: 02)
  private readonly ORIGIN_STATE = 'HIMACHAL PRADESH';
  private readonly AYUSH_GST_RATE = 5; // Standard 5% GST for licensed Ayurvedic medicine
  private readonly HSN_CODE = '30049011'; // HSN for Medicaments of Ayurvedic system

  /**
   * Calculates GST breakdown based on buyer state and order value.
   */
  public calculateTax(
    subtotalAfterDiscount: number,
    destinationState: string = 'HIMACHAL PRADESH'
  ): TaxBreakdown {
    const isInterState =
      destinationState.trim().toUpperCase() !== this.ORIGIN_STATE;

    // Price is inclusive of GST in Indian retail, but for enterprise invoices we break down the base:
    // Taxable Amount = Subtotal / (1 + Rate / 100)
    const gstRateFraction = this.AYUSH_GST_RATE / 100;
    const taxableAmount = Math.round((subtotalAfterDiscount / (1 + gstRateFraction)) * 100) / 100;
    const totalTax = Math.round((subtotalAfterDiscount - taxableAmount) * 100) / 100;

    let cgst = 0;
    let sgst = 0;
    let igst = 0;

    if (isInterState) {
      igst = totalTax;
    } else {
      cgst = Math.round((totalTax / 2) * 100) / 100;
      sgst = Math.round((totalTax / 2) * 100) / 100;
    }

    return {
      hsnCode: this.HSN_CODE,
      gstRate: this.AYUSH_GST_RATE,
      taxableAmount,
      isInterState,
      cgst,
      sgst,
      igst,
      totalTax,
    };
  }

  /**
   * Calculates shipping fees based on order subtotal, destination state/pincode, and method.
   */
  public calculateShipping(
    subtotal: number,
    pincode: string = '110001',
    state: string = 'Delhi',
    method: 'STANDARD' | 'EXPRESS_AIR' | 'COLD_CHAIN' = 'STANDARD'
  ): ShippingRateResult {
    const cleanPincode = (pincode || '110001').replace(/\D/g, '');
    const firstDigit = cleanPincode[0];

    // Classify Indian Postal Zones
    let zone: ShippingRateResult['zone'] = 'NORTH_ZONE';
    let estimatedDays = '2-4 Business Days';

    if (['1', '2'].includes(firstDigit)) {
      zone = 'NORTH_ZONE'; // Delhi, Haryana, Punjab, HP, UP, J&K
      estimatedDays = '1-3 Business Days';
    } else if (['3', '4'].includes(firstDigit)) {
      zone = 'WEST_ZONE'; // Gujarat, Rajasthan, Maharashtra
      estimatedDays = '3-4 Business Days';
    } else if (['5', '6'].includes(firstDigit)) {
      zone = 'SOUTH_ZONE'; // Karnataka, AP, Telangana, Tamil Nadu, Kerala
      estimatedDays = '3-5 Business Days';
    } else if (['7', '8'].includes(firstDigit)) {
      zone = 'EAST_ZONE'; // WB, Odisha, Bihar, North East
      estimatedDays = '4-6 Business Days';
    }

    // Free shipping threshold for retail customers is ₹499
    const isFreeShippingEligible = subtotal >= 499;

    let charge = 0;
    if (method === 'STANDARD') {
      charge = isFreeShippingEligible ? 0 : 60;
    } else if (method === 'EXPRESS_AIR') {
      charge = isFreeShippingEligible ? 80 : 140;
      estimatedDays = '1-2 Business Days Priority Air';
    } else if (method === 'COLD_CHAIN') {
      charge = 250;
      estimatedDays = '24-48 Hours Temperature Monitored';
    }

    return {
      shippingCharge: charge,
      shippingMethod: method,
      isFreeShipping: charge === 0,
      estimatedDeliveryDays: estimatedDays,
      zone,
    };
  }
}

export const shippingTaxService = new ShippingTaxService();
