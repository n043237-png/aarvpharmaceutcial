/**
 * AARV Pharmaceutical - Enterprise API Routes
 * Mounts endpoints for E-Commerce, Portals, ERP, CRM, Search, Reports, and Mobile APIs.
 */

import { Router } from 'express';
import { enterpriseController } from '../controllers/enterprise.controller.js';
import { authenticateOptional } from '../middleware/auth.middleware.js';

const router = Router();

// --- E-Commerce & Coupons ---
router.post('/coupons/validate', (req, res) => enterpriseController.validateCoupon(req, res));
router.get('/coupons', (req, res) => enterpriseController.listCoupons(req, res));
router.post('/checkout/calculate', (req, res) => enterpriseController.calculateCheckout(req, res));
router.post('/payments/initiate', (req, res) => enterpriseController.initiatePayment(req, res));
router.post('/payments/verify', (req, res) => enterpriseController.verifyPayment(req, res));

// --- Orders & Invoicing ---
router.post('/orders/create', (req, res) => enterpriseController.createOrder(req, res));
router.get('/orders/:id/details', (req, res) => enterpriseController.getOrder(req, res));
router.get('/orders/:id/invoice', (req, res) => enterpriseController.downloadInvoice(req, res));
router.get('/orders/:id/packing-slip', (req, res) => enterpriseController.downloadPackingSlip(req, res));
router.post('/orders/:id/return', (req, res) => enterpriseController.requestReturn(req, res));

// --- Customer Portal ---
router.get('/customer/profile', authenticateOptional, (req, res) => enterpriseController.getCustomerProfile(req as any, res));
router.post('/customer/addresses', authenticateOptional, (req, res) => enterpriseController.addCustomerAddress(req as any, res));
router.delete('/customer/addresses/:id', authenticateOptional, (req, res) => enterpriseController.deleteCustomerAddress(req as any, res));
router.post('/customer/wishlist/toggle', authenticateOptional, (req, res) => enterpriseController.toggleWishlist(req as any, res));
router.post('/customer/tickets', authenticateOptional, (req, res) => enterpriseController.createCustomerTicket(req as any, res));

// --- Dealer Portal ---
router.get('/dealer/dashboard', (req, res) => enterpriseController.getDealerDashboard(req, res));
router.post('/dealer/bulk-orders', (req, res) => enterpriseController.createDealerBulkOrder(req, res));

// --- Distributor Portal ---
router.get('/distributor/dashboard', (req, res) => enterpriseController.getDistributorDashboard(req, res));

// --- ERP (Warehouses, Suppliers, Purchasing, Finance) ---
router.get('/erp/warehouses', (req, res) => enterpriseController.getWarehouses(req, res));
router.post('/erp/transfers', (req, res) => enterpriseController.initiateStockTransfer(req, res));
router.get('/erp/purchasing', (req, res) => enterpriseController.getPurchasingAndSuppliers(req, res));
router.post('/erp/purchase-orders', (req, res) => enterpriseController.createPurchaseOrder(req, res));
router.get('/erp/finance', (req, res) => enterpriseController.getFinanceSummary(req, res));

// --- CRM & Marketing ---
router.get('/crm/leads', (req, res) => enterpriseController.getCrmLeads(req, res));
router.post('/crm/leads', (req, res) => enterpriseController.createCrmLead(req, res));
router.patch('/crm/leads/:id/stage', (req, res) => enterpriseController.updateCrmStage(req, res));
router.get('/marketing/campaigns', (req, res) => enterpriseController.getMarketingCampaigns(req, res));
router.post('/marketing/campaigns', (req, res) => enterpriseController.createMarketingCampaign(req, res));

// --- Search Engine ---
router.get('/search/autocomplete', (req, res) => enterpriseController.searchAutocomplete(req, res));
router.get('/search', (req, res) => enterpriseController.searchFormulations(req, res));

// --- Reports Export ---
router.get('/reports/gst-sales', (req, res) => enterpriseController.exportGstReport(req, res));
router.get('/reports/inventory-valuation', (req, res) => enterpriseController.exportInventoryReport(req, res));
router.get('/reports/dealer-ledger', (req, res) => enterpriseController.exportDealerReport(req, res));

// --- Mobile App Aggregated Endpoints ---
router.get('/mobile/home', (req, res) => enterpriseController.getMobileHome(req, res));

export default router;
