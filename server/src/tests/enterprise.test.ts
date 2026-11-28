/**
 * AARV Pharmaceutical - Enterprise Services Automated Integration Tests
 * Validates E-Commerce, Coupons, GST & Shipping, Payments, OMS, Dealer Tier Margins,
 * Multi-Warehouse Transfers, and Advanced Search.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { couponService } from '../services/coupon.service.js';
import { shippingTaxService } from '../services/shippingTax.service.js';
import { paymentService } from '../services/payment.service.js';
import { orderService } from '../services/order.service.js';
import { invoiceService } from '../services/invoice.service.js';
import { dealerService } from '../services/dealer.service.js';
import { warehouseService } from '../services/warehouse.service.js';
import { searchService } from '../services/search.service.js';

describe('AARV Pharmaceutical - Enterprise Ecosystem Test Suite', () => {
  describe('E-Commerce: Coupons & Discount Rules', () => {
    it('should validate and apply AARVFIRST (15% off orders >= 499)', () => {
      const res = couponService.validateCoupon('AARVFIRST', 1000);
      assert.equal(res.isValid, true);
      assert.equal(res.discountAmount, 150);
      assert.equal(res.finalTotal, 850);
    });

    it('should reject coupon if cart subtotal is below minimum threshold', () => {
      const res = couponService.validateCoupon('AYURVEDA20', 400); // requires 999
      assert.equal(res.isValid, false);
      assert.match(res.message, /Minimum cart value/);
    });

    it('should gracefully reject invalid coupon code', () => {
      const res = couponService.validateCoupon('BOGUS99', 1500);
      assert.equal(res.isValid, false);
      assert.equal(res.discountAmount, 0);
    });
  });

  describe('E-Commerce: GST & Shipping Calculations', () => {
    it('should compute intra-state 5% GST split equally as CGST and SGST for Himachal Pradesh', () => {
      const tax = shippingTaxService.calculateTax(1050, 'Himachal Pradesh');
      assert.equal(tax.gstRate, 5);
      assert.equal(tax.isInterState, false);
      assert.ok(tax.cgst > 0);
      assert.ok(tax.sgst > 0);
      assert.equal(tax.igst, 0);
    });

    it('should compute inter-state 5% GST as IGST for other states (e.g. Maharashtra)', () => {
      const tax = shippingTaxService.calculateTax(1050, 'Maharashtra');
      assert.equal(tax.isInterState, true);
      assert.ok(tax.igst > 0);
      assert.equal(tax.cgst, 0);
      assert.equal(tax.sgst, 0);
    });

    it('should award free shipping for retail orders >= 499', () => {
      const ship = shippingTaxService.calculateShipping(650, '110001', 'Delhi', 'STANDARD');
      assert.equal(ship.isFreeShipping, true);
      assert.equal(ship.shippingCharge, 0);
    });

    it('should levy 60 INR shipping for retail orders under 499 threshold', () => {
      const ship = shippingTaxService.calculateShipping(299, '110001', 'Delhi', 'STANDARD');
      assert.equal(ship.isFreeShipping, false);
      assert.equal(ship.shippingCharge, 60);
    });
  });

  describe('Payments & Order Management (OMS)', () => {
    it('should initialize payment and place customer order with invoice generation', () => {
      const result = orderService.createOrder({
        customerName: 'Test Patient',
        customerEmail: 'patient@test.com',
        customerPhone: '+91 99999 88888',
        items: [
          {
            productId: 'prod-1',
            productName: 'AARV Paralytic Go Oil (100ml)',
            sku: 'AARV-PGO-100',
            quantity: 1,
            unitPrice: 599,
          },
        ],
        shippingAddress: {
          fullName: 'Test Patient',
          phone: '+91 99999 88888',
          addressLine1: '42 Health Road',
          city: 'Shimla',
          state: 'Himachal Pradesh',
          pincode: '171001',
        },
        paymentMethod: 'UPI_QR',
      });

      assert.ok(result.order.id);
      assert.match(result.order.orderNumber, /^AARV-2026-/);
      assert.equal(result.order.orderStatus, 'CONFIRMED');

      // Test invoice HTML generator
      const invoiceHtml = invoiceService.generateInvoiceHtml(result.order);
      assert.ok(invoiceHtml.includes('ORIGINAL TAX INVOICE'));
      assert.ok(invoiceHtml.includes(result.order.orderNumber));
    });
  });

  describe('Dealer Portal: B2B Wholesale Pricing & Margins', () => {
    it('should compute correct wholesale rate based on Platinum tier (45% margin)', () => {
      const rate = dealerService.calculateWholesalePrice(599, 'PLATINUM');
      assert.equal(rate, 329.45);
    });

    it('should compute correct wholesale rate based on Silver tier (25% margin)', () => {
      const rate = dealerService.calculateWholesalePrice(599, 'SILVER');
      assert.equal(rate, 449.25);
    });
  });

  describe('ERP & Multi-Warehouse Stock Transfers', () => {
    it('should initiate inter-warehouse transfer with tracking LR number', () => {
      const transfer = warehouseService.initiateStockTransfer({
        sourceWarehouseId: 'wh-solan-01',
        destinationWarehouseId: 'wh-delhi-02',
        productId: 'prod-1',
        productName: 'AARV Paralytic Go Oil (100ml)',
        sku: 'AARV-PGO-100',
        batchNumber: 'PGO-2026-B04',
        quantityBoxes: 10,
        unitsPerBox: 24,
        transporter: 'Himachal Express',
        lrNumber: 'LR-99881',
        dispatchedBy: 'Warehouse Pharmacist',
      });

      assert.ok(transfer.id);
      assert.equal(transfer.totalUnits, 240);
      assert.equal(transfer.status, 'DISPATCHED_IN_TRANSIT');
    });
  });

  describe('Search Engine: Autocomplete & Phonetic Match', () => {
    it('should return autocomplete suggestions for keyword "oil"', () => {
      const res = searchService.getAutocomplete('oil');
      assert.ok(res.length > 0);
    });

    it('should resolve voice query "dard ka tel" to joint pain formulations', () => {
      const res = searchService.searchFormulations({ query: 'dard ka tel' });
      assert.ok(res.length > 0);
      assert.match(res[0].name.toLowerCase(), /paralytic[- ]?go oil/);
    });
  });
});
