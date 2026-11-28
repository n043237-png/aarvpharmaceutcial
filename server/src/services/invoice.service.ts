/**
 * AARV Pharmaceutical - GST Tax Invoice & Packing Slip Generator
 * Generates structured GST invoice data and printable HTML formats for customers & warehouse dispatches.
 */

import { OrderRecord } from './order.service.js';

export class InvoiceService {
  private readonly COMPANY_NAME = 'AARV Pharmaceutical Pvt. Ltd.';
  private readonly COMPANY_GSTIN = '02AABCA1234F1Z8';
  private readonly COMPANY_DL_NO = 'HP-SOL-2024-AYUSH-8891';
  private readonly FACILITY_ADDRESS = 'Plot 42-45, Industrial Area, Sector 2, Solan, Himachal Pradesh - 173212';
  private readonly CONTACT_EMAIL = 'support@aarvpharmaceutical.com';
  private readonly CONTACT_PHONE = '+91 98765 43210';

  /**
   * Generates printable GST Tax Invoice HTML for an order.
   */
  public generateInvoiceHtml(order: OrderRecord): string {
    const invoiceNumber = `INV-${order.orderNumber.replace('AARV-', '')}`;
    const invoiceDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const itemsHtml = order.items
      .map(
        (it, idx) => `
      <tr style="border-bottom: 1px solid #e5e7eb;">
        <td style="padding: 10px; text-align: center;">${idx + 1}</td>
        <td style="padding: 10px;">
          <strong>${it.productName}</strong><br/>
          <span style="font-size: 11px; color: #6b7280;">SKU: ${it.sku} | HSN: 30049011</span>
        </td>
        <td style="padding: 10px; text-align: center;">${it.quantity}</td>
        <td style="padding: 10px; text-align: right;">₹${it.unitPrice.toFixed(2)}</td>
        <td style="padding: 10px; text-align: right;">₹${it.totalPrice.toFixed(2)}</td>
      </tr>
    `
      )
      .join('');

    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Tax Invoice - ${invoiceNumber}</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1f2937; margin: 0; padding: 0; background: #f9fafb; }
    .page-container { max-width: 850px; margin: 20px auto; background: #ffffff; padding: 32px; border: 1px solid #e5e7eb; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); border-radius: 8px; }
    
    /* Top Action Bar (hidden on print) */
    .download-banner {
      background: #064e3b;
      color: #ffffff;
      padding: 12px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .banner-title { font-size: 14px; font-weight: 600; }
    .banner-sub { font-size: 12px; color: #a7f3d0; margin-left: 8px; }
    .btn-group { display: flex; gap: 8px; }
    .btn-download {
      background: #10b981;
      color: #ffffff;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 0.15s;
    }
    .btn-download:hover { background: #059669; }
    .btn-download:disabled { opacity: 0.7; cursor: not-allowed; }
    .btn-pdf {
      background: #047857;
      color: #ffffff;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 0.15s;
    }
    .btn-pdf:hover { background: #065f46; }
    .btn-secondary {
      background: rgba(255,255,255,0.15);
      color: #ffffff;
      border: 1px solid rgba(255,255,255,0.3);
      padding: 8px 14px;
      border-radius: 6px;
      font-size: 13px;
      cursor: pointer;
    }
    .btn-secondary:hover { background: rgba(255,255,255,0.25); }

    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f5132; padding-bottom: 16px; margin-bottom: 20px; }
    .company-title { color: #0f5132; font-size: 22px; font-weight: bold; margin: 0 0 4px 0; }
    .invoice-title { font-size: 20px; font-weight: bold; color: #111827; text-align: right; }
    .grid { display: flex; justify-content: space-between; margin-bottom: 24px; font-size: 13px; }
    .col { width: 48%; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 13px; }
    th { background: #f3f4f6; color: #374151; padding: 10px; text-align: left; }
    .summary-table { width: 280px; margin-left: auto; margin-bottom: 24px; font-size: 13px; }
    .summary-table td { padding: 6px 0; }
    .footer { font-size: 11px; color: #6b7280; border-top: 1px solid #e5e7eb; padding-top: 12px; text-align: center; }

    @media print {
      .no-print { display: none !important; }
      body { background: #ffffff; padding: 0; }
      .page-container { margin: 0; padding: 16px; border: none; box-shadow: none; max-width: 100%; }
    }
  </style>
</head>
<body>
  <!-- Action Bar -->
  <div class="download-banner no-print">
    <div class="banner-title">
      📄 GST Tax Invoice - #${invoiceNumber}
      <span class="banner-sub">(Order #${order.orderNumber})</span>
    </div>
    <div class="btn-group">
      <a href="?download=true" class="btn-download" title="Instantly download the Tax Invoice file">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        Direct Download File
      </a>
      <button id="dl-btn" onclick="downloadInvoicePDF()" class="btn-pdf" title="Generate and download actual PDF file">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
        </svg>
        Download as PDF
      </button>
    </div>
  </div>

  <div class="page-container">
    <div class="header">
    <div>
      <h1 class="company-title">${this.COMPANY_NAME}</h1>
      <div style="font-size: 12px; color: #4b5563;">
        ${this.FACILITY_ADDRESS}<br/>
        <strong>GSTIN:</strong> ${this.COMPANY_GSTIN} | <strong>Ayush D.L.:</strong> ${this.COMPANY_DL_NO}<br/>
        Email: ${this.CONTACT_EMAIL} | Phone: ${this.CONTACT_PHONE}
      </div>
    </div>
    <div>
      <div class="invoice-title">ORIGINAL TAX INVOICE</div>
      <div style="font-size: 12px; color: #4b5563; text-align: right; margin-top: 4px;">
        <strong>Invoice No:</strong> ${invoiceNumber}<br/>
        <strong>Date:</strong> ${invoiceDate}<br/>
        <strong>Order Ref:</strong> #${order.orderNumber}
      </div>
    </div>
  </div>

  <div class="grid">
    <div class="col">
      <strong style="color: #0f5132;">BILLED & SHIPPED TO:</strong><br/>
      <strong>${order.shippingAddress.fullName}</strong><br/>
      ${order.shippingAddress.addressLine1}${order.shippingAddress.addressLine2 ? ', ' + order.shippingAddress.addressLine2 : ''}<br/>
      ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}<br/>
      Phone: ${order.shippingAddress.phone}<br/>
      ${order.shippingAddress.email ? 'Email: ' + order.shippingAddress.email : ''}
    </div>
    <div class="col" style="text-align: right;">
      <strong>PAYMENT & DISPATCH SUMMARY:</strong><br/>
      Payment Mode: <strong>${order.paymentMethod}</strong> (${order.paymentStatus})<br/>
      ${order.courierPartner ? `Courier Partner: <strong>${order.courierPartner}</strong><br/>` : ''}
      ${order.trackingNumber ? `AWB / Tracking: <strong>${order.trackingNumber}</strong><br/>` : ''}
      Place of Supply: <strong>${order.shippingAddress.state}</strong>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 40px; text-align: center;">#</th>
        <th>Product Description & Dosage</th>
        <th style="width: 60px; text-align: center;">Qty</th>
        <th style="width: 100px; text-align: right;">Rate (₹)</th>
        <th style="width: 110px; text-align: right;">Total Amount (₹)</th>
      </tr>
    </thead>
    <tbody>
      ${itemsHtml}
    </tbody>
  </table>

  <table class="summary-table">
    <tr>
      <td>Subtotal:</td>
      <td style="text-align: right;">₹${order.subtotal.toFixed(2)}</td>
    </tr>
    ${
      order.discount > 0
        ? `<tr>
      <td style="color: #059669;">Discount (${order.couponCode || 'Promotional'}):</td>
      <td style="text-align: right; color: #059669;">-₹${order.discount.toFixed(2)}</td>
    </tr>`
        : ''
    }
    <tr>
      <td>Shipping & Handling:</td>
      <td style="text-align: right;">${order.shippingFee === 0 ? 'FREE' : '₹' + order.shippingFee.toFixed(2)}</td>
    </tr>
    <tr>
      <td>GST Included (5% Ayush):</td>
      <td style="text-align: right;">₹${order.taxAmount.toFixed(2)}</td>
    </tr>
    <tr style="border-top: 2px solid #111827; font-weight: bold; font-size: 15px;">
      <td style="padding-top: 8px;">Grand Total:</td>
      <td style="text-align: right; padding-top: 8px; color: #0f5132;">₹${order.total.toFixed(2)}</td>
    </tr>
  </table>

  <div class="footer">
    This is an authentic computer-generated digital tax invoice issued by AARV Pharmaceutical Pvt. Ltd. under Ayush & GST guidelines.<br/>
    For clinical dosage support or pharmacovigilance reports, please dial +91 98765 43210.
  </div>
  </div><!-- end page-container -->

  <script>
    function downloadInvoicePDF() {
      var btn = document.getElementById('dl-btn');
      var originalHtml = btn.innerHTML;
      btn.innerHTML = '⏳ Downloading PDF...';
      btn.disabled = true;

      var element = document.querySelector('.page-container');
      var filename = 'Tax-Invoice-${invoiceNumber}.pdf';

      if (window.html2pdf) {
        var opt = {
          margin:       [8, 8, 8, 8],
          filename:     filename,
          image:        { type: 'jpeg', quality: 0.98 },
          html2canvas:  { scale: 2, useCORS: true, logging: false },
          jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        window.html2pdf().set(opt).from(element).save().then(function() {
          btn.innerHTML = '✓ Downloaded!';
          setTimeout(function() {
            btn.innerHTML = originalHtml;
            btn.disabled = false;
          }, 2500);
        }).catch(function(err) {
          console.error('html2pdf error:', err);
          fallbackFileDownload();
        });
      } else {
        fallbackFileDownload();
      }

      function fallbackFileDownload() {
        // Fallback: download as standalone self-printing invoice HTML file
        var blob = new Blob([document.documentElement.outerHTML], { type: 'text/html;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'Tax-Invoice-${invoiceNumber}.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        btn.innerHTML = '✓ Downloaded Invoice!';
        setTimeout(function() {
          btn.innerHTML = originalHtml;
          btn.disabled = false;
        }, 2500);
        window.print();
      }
    }
  </script>
</body>
</html>
    `;
  }

  /**
   * Generates warehouse packing slip and shipping label HTML.
   */
  public generatePackingSlipHtml(order: OrderRecord): string {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Packing Slip - ${order.orderNumber}</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; }
    .box { border: 2px dashed #000; padding: 15px; margin-bottom: 20px; }
    .qr { font-family: monospace; font-size: 16px; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
  </style>
</head>
<body>
  <div class="box">
    <div style="display: flex; justify-content: space-between;">
      <div>
        <h2 style="margin: 0;">WAREHOUSE DISPATCH MANIFEST</h2>
        <p>Order: <strong>#${order.orderNumber}</strong> | Date: ${new Date(order.createdAt).toLocaleDateString()}</p>
        <p>Courier: <strong>${order.courierPartner || 'STANDARD DISPATCH'}</strong> | AWB: <strong>${order.trackingNumber || 'PENDING'}</strong></p>
      </div>
      <div style="text-align: right;">
        <span class="qr">[ BARCODE: ${order.orderNumber} ]</span>
      </div>
    </div>
    <hr/>
    <p><strong>Deliver To:</strong><br/>
    ${order.shippingAddress.fullName} | Ph: ${order.shippingAddress.phone}<br/>
    ${order.shippingAddress.addressLine1}, ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}</p>
  </div>

  <h3>Formulations to Pick & Pack:</h3>
  <table>
    <thead>
      <tr>
        <th>SKU</th>
        <th>Product Formulation</th>
        <th>Required Quantity</th>
        <th>Quality Inspection Check</th>
      </tr>
    </thead>
    <tbody>
      ${order.items
        .map(
          (it) => `
        <tr>
          <td><strong>${it.sku}</strong></td>
          <td>${it.productName}</td>
          <td style="font-size: 14px; font-weight: bold;">${it.quantity} units</td>
          <td>[  ] Tamper seal verified & Expiry > 18 months</td>
        </tr>
      `
        )
        .join('')}
    </tbody>
  </table>
  <br/>
  <p>Packed by Pharmacist: ____________________ Date: ___________ Inspection Stamp: ___________</p>
</body>
</html>
    `;
  }
}

export const invoiceService = new InvoiceService();
