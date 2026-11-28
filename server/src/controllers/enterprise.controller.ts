/**
 * AARV Pharmaceutical - Unified Enterprise Controller
 * Powers E-Commerce, Portals (Customer, Dealer, Distributor), ERP, CRM,
 * Logistics, Advanced Search, and Reporting endpoints.
 */

import { Request, Response } from 'express';
import { couponService } from '../services/coupon.service.js';
import { shippingTaxService } from '../services/shippingTax.service.js';
import { paymentService } from '../services/payment.service.js';
import { orderService } from '../services/order.service.js';
import { invoiceService } from '../services/invoice.service.js';
import { customerService } from '../services/customer.service.js';
import { dealerService } from '../services/dealer.service.js';
import { distributorService } from '../services/distributor.service.js';
import { warehouseService } from '../services/warehouse.service.js';
import { purchasingService } from '../services/purchasing.service.js';
import { crmService } from '../services/crm.service.js';
import { financeService } from '../services/finance.service.js';
import { marketingService } from '../services/marketing.service.js';
import { searchService } from '../services/search.service.js';
import { reportService } from '../services/report.service.js';
import { ApiResponse } from '../core/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';
import { INITIAL_PRODUCTS } from '../data/mockData.js';

export class EnterpriseController {
  // --- E-Commerce & Coupons ---
  public validateCoupon(req: Request, res: Response) {
    const { code, subtotal } = req.body;
    const result = couponService.validateCoupon(code, Number(subtotal) || 0);
    return ApiResponse.success(res, result, result.message);
  }

  public listCoupons(req: Request, res: Response) {
    const coupons = couponService.getAllCoupons();
    return ApiResponse.success(res, coupons, 'Active coupons retrieved');
  }

  public calculateCheckout(req: Request, res: Response) {
    const { subtotal, state, pincode, shippingMethod } = req.body;
    const tax = shippingTaxService.calculateTax(Number(subtotal) || 0, state);
    const shipping = shippingTaxService.calculateShipping(
      Number(subtotal) || 0,
      pincode,
      state,
      shippingMethod
    );
    const total = Number(subtotal) + shipping.shippingCharge;
    return ApiResponse.success(res, { tax, shipping, total }, 'Checkout calculations computed');
  }

  // --- Payments & Orders ---
  public initiatePayment(req: Request, res: Response) {
    const result = paymentService.initiatePayment(req.body);
    return ApiResponse.success(res, result, 'Payment initiated successfully');
  }

  public verifyPayment(req: Request, res: Response) {
    const { transactionId, verificationData } = req.body;
    const result = paymentService.verifyPayment(transactionId, verificationData || {});
    return ApiResponse.success(res, result, result.message);
  }

  public createOrder(req: Request, res: Response) {
    const result = orderService.createOrder(req.body);
    return ApiResponse.created(res, result, 'Order placed successfully');
  }

  public getOrder(req: Request, res: Response) {
    const { id } = req.params;
    const order = orderService.getOrder(id);
    if (!order) return ApiResponse.error(res, 'Order not found', 404);
    return ApiResponse.success(res, order);
  }

  public downloadInvoice(req: Request, res: Response) {
    const { id } = req.params;
    const order = orderService.getOrder(id);
    if (!order) return res.status(404).send('Order not found');

    const invoiceNumber = `INV-${order.orderNumber.replace('AARV-', '')}`;

    if (req.query.download === 'true' || req.query.download === '1') {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="Tax-Invoice-${invoiceNumber}.html"`);
      const html = invoiceService.generateInvoiceHtml(order);
      return res.send(html);
    }

    const html = invoiceService.generateInvoiceHtml(order);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.send(html);
  }

  public downloadPackingSlip(req: Request, res: Response) {
    const { id } = req.params;
    const order = orderService.getOrder(id);
    if (!order) return res.status(404).send('Order not found');
    const html = invoiceService.generatePackingSlipHtml(order);
    res.setHeader('Content-Type', 'text/html');
    return res.send(html);
  }

  public requestReturn(req: Request, res: Response) {
    const { id } = req.params;
    const { reason, notes } = req.body;
    const order = orderService.requestReturn(id, reason, notes);
    return ApiResponse.success(res, order, 'Return requested successfully');
  }

  // --- Customer Portal ---
  public getCustomerProfile(req: AuthenticatedRequest, res: Response) {
    const userId = req.user?.userId || 'usr-cust-1';
    const addresses = customerService.getAddresses(userId);
    const orders = orderService.getCustomerOrders(userId);
    const wishlistIds = customerService.getWishlist(userId);
    const wishlistProducts = INITIAL_PRODUCTS.filter((p) => wishlistIds.includes(p.id));
    const prescriptions = customerService.getPrescriptions(userId);
    const tickets = customerService.getTickets(userId);

    return ApiResponse.success(res, {
      user: {
        id: userId,
        fullName: 'Vikramaditya Verma',
        email: 'vikram.verma@example.com',
        phone: '+91 98112 34567',
        role: 'CUSTOMER',
        membershipTier: 'Ayush Gold Member',
      },
      addresses,
      orders,
      wishlist: wishlistProducts,
      prescriptions,
      tickets,
    });
  }

  public addCustomerAddress(req: AuthenticatedRequest, res: Response) {
    const userId = req.user?.userId || 'usr-cust-1';
    const address = customerService.addAddress(userId, req.body);
    return ApiResponse.created(res, address, 'Address added successfully');
  }

  public deleteCustomerAddress(req: AuthenticatedRequest, res: Response) {
    const userId = req.user?.userId || 'usr-cust-1';
    const success = customerService.deleteAddress(userId, req.params.id);
    return ApiResponse.success(res, { success }, 'Address deleted');
  }

  public toggleWishlist(req: AuthenticatedRequest, res: Response) {
    const userId = req.user?.userId || 'usr-cust-1';
    const { productId } = req.body;
    const result = customerService.toggleWishlist(userId, productId);
    return ApiResponse.success(res, result);
  }

  public createCustomerTicket(req: AuthenticatedRequest, res: Response) {
    const userId = req.user?.userId || 'usr-cust-1';
    const ticket = customerService.createTicket(userId, req.body);
    return ApiResponse.created(res, ticket, 'Support ticket created');
  }

  // --- Dealer Portal ---
  public getDealerDashboard(req: Request, res: Response) {
    const email = (req.query.email as string) || 'dealer@aarvpharmaceutical.com';
    const dealer = dealerService.getDealerByEmail(email) || dealerService.getAllDealers()[0];
    const orders = dealerService.getDealerOrders(dealer.id);
    const collaterals = dealerService.getMarketingCollaterals();
    const catalog = INITIAL_PRODUCTS.map((p) => ({
      ...p,
      dealerRate: dealerService.calculateWholesalePrice(p.price, dealer.tier),
      profitMarginPercent: dealer.discountMarginPercent,
    }));

    return ApiResponse.success(res, {
      dealer,
      orders,
      collaterals,
      catalog,
    });
  }

  public createDealerBulkOrder(req: Request, res: Response) {
    const order = dealerService.createBulkOrder(req.body);
    return ApiResponse.created(res, order, 'B2B Wholesale bulk order approved');
  }

  // --- Distributor Portal ---
  public getDistributorDashboard(req: Request, res: Response) {
    const email = (req.query.email as string) || 'distributor@aarvpharmaceutical.com';
    const distributor =
      distributorService.getDistributorByEmail(email) || distributorService.getDistributorById('dist-north-1');
    const performance = distributor ? distributorService.getTerritoryPerformance(distributor.id) : [];
    return ApiResponse.success(res, { distributor, performance });
  }

  // --- ERP Modules (Warehouses, Suppliers, Purchasing, Finance) ---
  public getWarehouses(req: Request, res: Response) {
    const list = warehouseService.getAllWarehouses();
    const transfers = warehouseService.getAllTransfers();
    return ApiResponse.success(res, { warehouses: list, transfers });
  }

  public initiateStockTransfer(req: Request, res: Response) {
    const transfer = warehouseService.initiateStockTransfer(req.body);
    return ApiResponse.created(res, transfer, 'Inter-warehouse stock transfer initiated');
  }

  public getPurchasingAndSuppliers(req: Request, res: Response) {
    const vendors = purchasingService.getAllVendors();
    const purchaseOrders = purchasingService.getAllPurchaseOrders();
    return ApiResponse.success(res, { vendors, purchaseOrders });
  }

  public createPurchaseOrder(req: Request, res: Response) {
    const po = purchasingService.createPurchaseOrder(req.body);
    return ApiResponse.created(res, po, 'Purchase order created and issued to vendor');
  }

  public getFinanceSummary(req: Request, res: Response) {
    const summary = financeService.getFinancialSummary();
    const expenses = financeService.getAllExpenses();
    return ApiResponse.success(res, { summary, expenses });
  }

  // --- CRM & Marketing ---
  public getCrmLeads(req: Request, res: Response) {
    const leads = crmService.getAllLeads();
    return ApiResponse.success(res, leads);
  }

  public createCrmLead(req: Request, res: Response) {
    const lead = crmService.createLead(req.body);
    return ApiResponse.created(res, lead, 'Lead added to CRM');
  }

  public updateCrmStage(req: Request, res: Response) {
    const { id } = req.params;
    const { stage, notes } = req.body;
    const lead = crmService.updateLeadStage(id, stage, notes);
    return ApiResponse.success(res, lead, 'Lead stage updated');
  }

  public getMarketingCampaigns(req: Request, res: Response) {
    const campaigns = marketingService.getAllCampaigns();
    return ApiResponse.success(res, campaigns);
  }

  public createMarketingCampaign(req: Request, res: Response) {
    const campaign = marketingService.createCampaign(req.body);
    return ApiResponse.created(res, campaign, 'Marketing campaign scheduled');
  }

  // --- Search Engine ---
  public searchAutocomplete(req: Request, res: Response) {
    const q = (req.query.q as string) || '';
    const suggestions = searchService.getAutocomplete(q);
    return ApiResponse.success(res, suggestions);
  }

  public searchFormulations(req: Request, res: Response) {
    const { query, category, sortBy, maxPrice } = req.query;
    const results = searchService.searchFormulations({
      query: query as string,
      category: category as string,
      sortBy: sortBy as any,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
    });
    return ApiResponse.success(res, results);
  }

  // --- Reports Export ---
  public exportGstReport(req: Request, res: Response) {
    const csv = reportService.generateGstSalesCsv();
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="AARV_GSTR1_Sales_Report.csv"');
    return res.send(csv);
  }

  public exportInventoryReport(req: Request, res: Response) {
    const csv = reportService.generateInventoryValuationCsv();
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="AARV_Inventory_Valuation_Report.csv"');
    return res.send(csv);
  }

  public exportDealerReport(req: Request, res: Response) {
    const csv = reportService.generateDealerLedgerCsv();
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="AARV_B2B_Dealer_Ledger.csv"');
    return res.send(csv);
  }

  // --- Mobile API Aggregated Home ---
  public getMobileHome(req: Request, res: Response) {
    const featured = INITIAL_PRODUCTS.slice(0, 4);
    const banners = [
      {
        id: 'mb-1',
        title: 'Authentic Himalayan Formulations',
        subtitle: '100% Shastriya Ayurvedic Medicine',
        imageUrl: '/images/hero/himalayas.jpg',
        ctaLink: '/products',
      },
    ];
    const categories = [
      { id: 'cat-ayurvedic-oils', name: 'Medicated Oils', icon: 'Droplets' },
      { id: 'cat-herbal-syrups', name: 'Herbal Syrups', icon: 'FlaskConical' },
      { id: 'cat-capsules-tablets', name: 'Tablets & Caps', icon: 'Pill' },
    ];
    return ApiResponse.success(res, {
      banners,
      categories,
      featuredProducts: featured,
      activeCoupons: couponService.getAllCoupons().slice(0, 2),
    });
  }
}

export const enterpriseController = new EnterpriseController();
