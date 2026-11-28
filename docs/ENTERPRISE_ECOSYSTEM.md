# AARV Pharmaceutical — Enterprise Business Ecosystem Architecture

**Version**: 2.0.0 (Enterprise Expansion)  
**Classification**: Unified Pharmaceutical Business & Operations Suite  
**Architectural Paradigm**: Clean Architecture, Modular Domain Services, Zero-Cloud Default, Cloud-Ready  

---

## 1. Executive Summary

This document specifies the architecture, domain services, REST API endpoints, and user interfaces of the expanded **AARV Pharmaceutical Enterprise Ecosystem**. The platform transforms from a corporate storefront and basic admin panel into a comprehensive digital enterprise suite powering:

1. **Omnichannel E-Commerce**: Online retail cart, live coupon validation, 5% Ayush GST calculation, zone-based shipping, and digital invoices.
2. **Unified Payment Gateway Layer**: Pluggable architecture supporting Cash on Delivery (COD), UPI Intent / QR Code, Razorpay, Stripe, PayU, Cashfree, and PhonePe.
3. **Dedicated Portals**:
   - **Customer Portal** (`/portal/customer`): Profile, address book, orders with live courier tracking, prescription vault, wishlist, and Vaidya consultation tickets.
   - **B2B Dealer Portal** (`/portal/dealer`): Wholesale master carton matrix, tiered trade margins (Silver 25%, Gold 35%, Platinum 45%), credit limit & ledger, and marketing collateral downloads.
   - **Distributor Portal** (`/portal/distributor`): Regional C&F super-stockist management, territory sales matrix, dealer supervision, and factory truckload replenishment.
4. **Order Management System (OMS)**: Full order lifecycle management (`PENDING` → `CONFIRMED` → `PACKED` → `SHIPPED` → `DELIVERED` → `RETURNS/REFUNDS`), AWB tracking history, and automated GST tax invoices.
5. **ERP & Raw Material Purchasing**: Botanical herb gatherers, amber glass packaging vendors, Purchase Orders (PO), and Goods Receipt Notes (GRN) with Quality Control Certificates of Analysis (CoA).
6. **Multi-Warehouse Logistics**: Central Solan Manufacturing Plant, North Zone Hub (Delhi NCR), and West Zone Depot (Mumbai), inter-depot stock transfers with Lorry Receipts (LR), and GS1 DataMatrix / QR serialization.
7. **Healthcare CRM & Sales Pipeline**: Medical representative outreaches, doctor clinic sampling, hospital tender tracking, call logs, and dealer onboarding.
8. **Executive Finance & Reporting**: Revenue recognition, manufacturing expense categorization, GSTR-1 CSV exports, inventory valuation reports, and dealer ledgers.
9. **Multi-Channel Marketing & Notifications**: WhatsApp Business broadcasts, SMS dosage reminders, promotional email sequences, and centralized notifications.
10. **Mobile Application APIs**: Dedicated lightweight aggregated endpoints (`/api/v1/mobile/home`) for native iOS and Android apps.

---

## 2. System Architecture Diagram

```mermaid
flowchart TD
    subgraph ClientLayer ["Client & Portal Presentation Layer (Next.js 14 App Router)"]
        PublicWeb["Corporate Website & E-Commerce\n(/, /shop, /product/[slug], /checkout)"]
        CustPortal["Customer Portal\n(/portal/customer)"]
        DealerPortal["B2B Dealer Portal\n(/portal/dealer)"]
        DistPortal["Distributor Portal\n(/portal/distributor)"]
        AdminConsole["Admin Master Console (ERP, CRM, OMS)\n(/dashboard/admin)"]
        MobileApp["Future iOS / Android Apps\n(React Native / Flutter)"]
    end

    subgraph ApiGateway ["API Gateway & Middleware Layer (Express.js Port 5000)"]
        AuthMiddleware["JWT Authentication & RBAC\n(Super Admin, Admin, Dealer, Customer)"]
        RateLimiter["Rate Limiters & Brute-Force Lockout"]
        ZodValidator["Zod Schema Request Validators"]
        HelmetCors["Helmet Security & Whitelisted CORS"]
    end

    subgraph DomainServices ["Enterprise Clean Architecture Domain Services"]
        CouponSvc["Coupon & Discount Service\n(coupon.service.ts)"]
        TaxShipSvc["GST & Zone Shipping Service\n(shippingTax.service.ts)"]
        PaymentSvc["Unified Payment Gateway Adapter\n(payment.service.ts)"]
        OrderSvc["Order Management System (OMS)\n(order.service.ts)"]
        InvoiceSvc["GST Tax Invoice Generator\n(invoice.service.ts)"]
        CustomerSvc["Customer & Rx Vault Service\n(customer.service.ts)"]
        DealerSvc["Dealer B2B Pricing & Ledger\n(dealer.service.ts)"]
        DistributorSvc["Distributor Territory Service\n(distributor.service.ts)"]
        WarehouseSvc["Multi-Warehouse & Transfers\n(warehouse.service.ts)"]
        PurchasingSvc["ERP Purchasing & Suppliers\n(purchasing.service.ts)"]
        CrmSvc["Healthcare CRM & Pipeline\n(crm.service.ts)"]
        FinanceSvc["Finance & GST Output Accounting\n(finance.service.ts)"]
        MarketingSvc["Marketing & Broadcast Service\n(marketing.service.ts)"]
        SearchSvc["Phonetic Voice & Search Engine\n(search.service.ts)"]
        ReportSvc["GSTR-1 & Valuation CSV Exporter\n(report.service.ts)"]
        NotifSvc["Centralized Notification Dispatcher\n(notification.service.ts)"]
    end

    subgraph DataStorage ["Data & Offline-First Persistence Layer"]
        PostgreSQL[(PostgreSQL 16 Local DB)]
        MemStore[(Instant High-Speed Fallback Store)]
        FileStorage["Local Storage Vault\n(storage/uploads/{products,catalogues,resumes,prescriptions,backups})"]
    end

    ClientLayer --> ApiGateway
    MobileApp -->|/api/v1/mobile/*| ApiGateway
    ApiGateway --> DomainServices
    DomainServices --> PostgreSQL
    DomainServices -.->|Offline Fallback| MemStore
    DomainServices --> FileStorage
```

---

## 3. Dedicated Portal Specifications

### 3.1 Customer Portal (`/portal/customer`)
- **My Orders & Tracking**: View order items, live shipping milestones (Verified → Packed → In Transit → Out for Delivery), tracking courier (Blue Dart / Delhivery), and one-click GST tax invoice download.
- **Prescription Vault**: Upload and store doctor prescriptions for regulated Shastriya classical formulations; verified by Chief Vaidya.
- **Saved Wishlist**: Instant "Move to Cart" button, compare products.
- **Address Book**: Manage primary and secondary addresses (Home, Office, Clinic) with PIN code routing.
- **Vaidya Consultations & Clinical Tickets**: Direct messaging with Ayurvedic practitioners regarding dosage, combinations, and dietary recommendations (*Pathya-Apathya*).

### 3.2 B2B Dealer Portal (`/portal/dealer`)
- **Profile & Tier Margins**:
  - **Silver Tier**: 25% wholesale discount off MRP.
  - **Gold Tier**: 35% wholesale discount off MRP.
  - **Platinum Tier**: 45% wholesale discount off MRP.
- **Credit & Ledger Strip**: Live tracking of Credit Limit (e.g. ₹5,00,000), Outstanding Balance (₹1,24,500), Available Credit Buffer (₹3,75,500), and 30-Day Net payment terms.
- **Master Carton Ordering Matrix**: Order formulations by standard master cartons (24 units per box) with live total unit calculation, wholesale price breakdown, 5% Ayush GST, and instant credit-approved PO generation.
- **Marketing Collateral Downloads**: High-resolution doctor visual aids, Q4 trade rate contracts, WHO-GMP certificates, and clinic counter standee graphics.

### 3.3 Regional Distributor Portal (`/portal/distributor`)
- **Executive Oversight**: Real-time monitoring of monthly sales volume across assigned territories (e.g. Northern Zone: Delhi NCR, Punjab Tri-City, Himachal Pradesh, Haryana).
- **Distributor Commission Ledger**: Automatic 6.5% super-stockist override commission calculation on all dealer dispatches within the territory.
- **Dealer Network Supervision**: Review and manage assigned retail stockists and chemists.
- **Direct Factory Replenishment**: Generate container / truckload replenishment requisitions to the Solan manufacturing plant.

---

## 4. E-Commerce, Payments & OMS Architecture

### 4.1 Live Coupon Engine
- **`AARVFIRST`**: 15% discount for first-time wellness seekers on orders above ₹499 (Max discount ₹250).
- **`AYURVEDA20`**: 20% discount on orders above ₹999 (Max discount ₹500).
- **`HEALTH100`**: Flat ₹100 cash discount on orders above ₹799.
- **`DEALERBULK`**: 30% discount on introductory bulk orders above ₹5,000.

### 4.2 GST & Delivery Charges
- **GST Slabs**: Standard 5% GST for licensed Ayurvedic medicaments (HSN 30049011). Automatically split into CGST (2.5%) + SGST (2.5%) for Himachal Pradesh intra-state buyers, or IGST (5%) for inter-state deliveries.
- **Delivery Slabs**:
  - Orders ≥ ₹499: **FREE Standard Shipping**.
  - Orders < ₹499: Flat ₹60 shipping fee.
  - Express Air Priority: ₹140 (1-2 business days).

### 4.3 Unified Payment Gateway
- **Cash on Delivery (COD)**: Zero advance payment required; payment collected by courier partner at delivery.
- **UPI QR Code Simulation**: Instant dynamic QR code payload compatible with Google Pay, PhonePe, Paytm, and BHIM UPI.
- **Razorpay / Cards / NetBanking**: Pluggable integration supporting debit/credit cards and net banking with signature verification and refund APIs.

---

## 5. Enterprise REST API Reference (v1)

### E-Commerce & Checkout
- `POST /api/v1/coupons/validate` — Validate coupon code against cart subtotal.
- `GET /api/v1/coupons` — List active promotional coupons.
- `POST /api/v1/checkout/calculate` — Compute tax and shipping based on PIN code and state.
- `POST /api/v1/payments/initiate` — Generate payment tokens and UPI QR strings.
- `POST /api/v1/payments/verify` — Verify cryptographic gateway signatures.

### Orders & OMS
- `POST /api/v1/orders/create` — Place new customer order with tax & shipping.
- `GET /api/v1/orders/:id/details` — Get order status, items, and tracking milestones.
- `GET /api/v1/orders/:id/invoice` — Download printable GST Tax Invoice HTML.
- `GET /api/v1/orders/:id/packing-slip` — Download warehouse packing slip & shipping label.
- `POST /api/v1/orders/:id/return` — Submit return / refund request.

### Portals
- `GET /api/v1/customer/profile` — Fetch customer addresses, orders, and Rx vault.
- `POST /api/v1/customer/addresses` — Add shipping address.
- `POST /api/v1/customer/wishlist/toggle` — Add/remove items from wishlist.
- `GET /api/v1/dealer/dashboard` — Fetch dealer tier, credit balance, and bulk matrix.
- `POST /api/v1/dealer/bulk-orders` — Submit master carton bulk purchase order.
- `GET /api/v1/distributor/dashboard` — Fetch territory performance and commission reports.

### ERP & Logistics
- `GET /api/v1/erp/warehouses` — List physical depots and stock balances.
- `POST /api/v1/erp/transfers` — Dispatch inter-warehouse stock transfer.
- `GET /api/v1/erp/purchasing` — List raw botanical vendors and purchase orders.
- `POST /api/v1/erp/purchase-orders` — Issue raw material procurement PO.
- `GET /api/v1/erp/finance` — Executive cashflow, net margin, and GST liability summary.

### CRM & Marketing
- `GET /api/v1/crm/leads` — List prospective clinics and franchise partners.
- `POST /api/v1/crm/leads` — Capture inbound healthcare lead.
- `PATCH /api/v1/crm/leads/:id/stage` — Update sales pipeline stage.
- `GET /api/v1/marketing/campaigns` — List WhatsApp and email broadcast campaigns.
- `POST /api/v1/marketing/campaigns` — Schedule promotional campaign.

### Search Engine & Reports
- `GET /api/v1/search/autocomplete?q=...` — Instant autocomplete suggestions.
- `GET /api/v1/search?query=...` — Faceted search with voice phonetic resolution.
- `GET /api/v1/reports/gst-sales` — Download GSTR-1 compliant CSV register.
- `GET /api/v1/reports/inventory-valuation` — Download stock valuation CSV.
- `GET /api/v1/reports/dealer-ledger` — Download B2B dealer credit ledger CSV.

### Mobile App
- `GET /api/v1/mobile/home` — Aggregated payload for native mobile app home screens.

---

## 6. Automated Test Coverage

The platform includes **24 automated integration tests** (`npm test --workspace=server`):
- **Authentication**: JWT generation, bcrypt verification, 15-minute brute-force lockout, refresh tokens.
- **Product Catalog**: Paginated listing, slug resolution, formulation keyword search.
- **Inventory & Batches**: Stock In inwarding, Stock Out dispatch, overdraft protection.
- **Disaster Recovery**: JSON snapshot generation, backup listing, bare-metal restore.
- **Coupons**: AARVFIRST (15%), AYURVEDA20 (20%), minimum cart thresholds, invalid code handling.
- **GST & Shipping**: Intra-state CGST+SGST, inter-state IGST, free shipping over ₹499.
- **OMS & Payments**: Payment initiation, order placement, GST tax invoice HTML generation.
- **Dealer Margins**: Platinum (45%) and Silver (25%) wholesale price calculations.
- **Multi-Warehouse**: Inter-warehouse stock transfer dispatch with Lorry Receipt (LR) tracking.
- **Search Engine**: Autocomplete query matching, colloquial/voice-search phonetic normalization.
