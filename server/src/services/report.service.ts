/**
 * AARV Pharmaceutical - Enterprise Reporting & GST Export Service
 * Generates audit-ready CSV, JSON, and summary tables for GSTR-1,
 * Inventory Stock Valuation, and B2B Dealer Performance ledgers.
 */

import { orderService } from './order.service.js';
import { dealerService } from './dealer.service.js';
import { INITIAL_PRODUCTS } from '../data/mockData.js';

export class ReportService {
  /**
   * Generates GSTR-1 compliant Sales Register CSV string.
   */
  public generateGstSalesCsv(): string {
    const orders = orderService.getAllOrders();

    const headers = [
      'Invoice/Order No',
      'Order Date',
      'Customer/Dealer Name',
      'Place of Supply (State)',
      'HSN Code',
      'Gross Amount (INR)',
      'Taxable Value (INR)',
      'GST Rate (%)',
      'CGST (INR)',
      'SGST (INR)',
      'IGST (INR)',
      'Total Tax (INR)',
      'Payment Mode',
      'Status',
    ];

    const rows = orders.map((o) => {
      const taxable = o.taxBreakdown?.taxableAmount || (o.total / 1.05).toFixed(2);
      const isInter = o.taxBreakdown?.isInterState;
      const totalTax = o.taxAmount || 0;
      const cgst = isInter ? 0 : (totalTax / 2).toFixed(2);
      const sgst = isInter ? 0 : (totalTax / 2).toFixed(2);
      const igst = isInter ? totalTax.toFixed(2) : 0;

      return [
        `"${o.orderNumber}"`,
        `"${new Date(o.createdAt).toLocaleDateString('en-IN')}"`,
        `"${o.customerName}"`,
        `"${o.shippingAddress?.state || 'Himachal Pradesh'}"`,
        `"30049011"`,
        o.total.toFixed(2),
        taxable,
        '5%',
        cgst,
        sgst,
        igst,
        totalTax.toFixed(2),
        `"${o.paymentMethod}"`,
        `"${o.orderStatus}"`,
      ].join(',');
    });

    return [headers.join(','), ...rows].join('\n');
  }

  /**
   * Generates Inventory Valuation CSV string.
   */
  public generateInventoryValuationCsv(): string {
    const headers = [
      'SKU',
      'Formulation Name',
      'Category',
      'MRP (INR)',
      'Estimated Cost (INR)',
      'Current In-Stock Units',
      'Total Inventory Valuation (INR)',
      'Buffer Status',
    ];

    const rows = INITIAL_PRODUCTS.map((p) => {
      const estCost = Math.round(p.price * 0.45 * 100) / 100;
      const stock = p.stock || 50;
      const valuation = Math.round(stock * estCost * 100) / 100;
      const status = stock > 25 ? 'IN_STOCK' : stock > 10 ? 'LOW_STOCK' : 'CRITICAL_LOW';

      return [
        `"${p.sku}"`,
        `"${p.name}"`,
        `"${p.categorySlug || 'general'}"`,
        p.price.toFixed(2),
        estCost.toFixed(2),
        stock,
        valuation.toFixed(2),
        `"${status}"`,
      ].join(',');
    });

    return [headers.join(','), ...rows].join('\n');
  }

  /**
   * Generates B2B Dealer Outstanding Ledger CSV string.
   */
  public generateDealerLedgerCsv(): string {
    const dealers = dealerService.getAllDealers();

    const headers = [
      'Dealer Code',
      'Company Name',
      'Contact Person',
      'State',
      'GSTIN',
      'Tier',
      'Credit Limit (INR)',
      'Outstanding Balance (INR)',
      'Available Credit (INR)',
      'Credit Days',
      'Status',
    ];

    const rows = dealers.map((d) => {
      const available = d.creditLimit - d.outstandingBalance;
      return [
        `"${d.dealerCode}"`,
        `"${d.companyName}"`,
        `"${d.contactPerson}"`,
        `"${d.state}"`,
        `"${d.gstNumber}"`,
        `"${d.tier}"`,
        d.creditLimit.toFixed(2),
        d.outstandingBalance.toFixed(2),
        available.toFixed(2),
        d.creditDays,
        `"${d.status}"`,
      ].join(',');
    });

    return [headers.join(','), ...rows].join('\n');
  }
}

export const reportService = new ReportService();
