'use client';

import React, { useState } from 'react';
import {
  Package,
  Layers,
  Truck,
  Building2,
  DollarSign,
  TrendingUp,
  FileSpreadsheet,
  Download,
  Users,
  PhoneCall,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  Plus,
  AlertTriangle,
  QrCode,
  Tag,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/lib/store';

export function EnterpriseEcosystemView() {
  const { addToast } = useCartStore();
  const [subTab, setSubTab] = useState<'oms' | 'crm' | 'erp' | 'warehouses' | 'finance' | 'marketing'>('oms');

  // OMS State
  const [orders, setOrders] = useState([
    {
      id: 'ord-1001',
      orderNumber: 'AARV-2026-9041',
      customer: 'Vikramaditya Verma',
      type: 'RETAIL ONLINE',
      amount: 1447,
      status: 'SHIPPED',
      courier: 'Blue Dart (AWB: 88902144)',
      payment: 'UPI (PAID)',
      date: '20 Nov 2026',
    },
    {
      id: 'blk-ord-1',
      orderNumber: 'AARV-B2B-2026-081',
      customer: 'Himalayan Ayur Medicos (Dealer)',
      type: 'WHOLESALE B2B',
      amount: 69175.26,
      status: 'DISPATCHED',
      courier: 'Himachal Express Cargo',
      payment: '30-Day Credit',
      date: '21 Nov 2026',
    },
    {
      id: 'ord-1002',
      orderNumber: 'AARV-2026-9042',
      customer: 'Pooja Bhattacharya',
      type: 'RETAIL ONLINE',
      amount: 849,
      status: 'CONFIRMED',
      courier: 'Delhivery Surface',
      payment: 'Cash on Delivery (PENDING)',
      date: '23 Nov 2026',
    },
  ]);

  // CRM Leads
  const [leads, setLeads] = useState([
    {
      id: 'lead-1',
      name: 'Dr. Vivek Swaminathan (MD)',
      org: 'AyurSanjivani Multispecialty Clinic',
      stage: 'SAMPLES_SENT',
      val: '₹6,00,000/yr',
      assigned: 'Sunil Mathur',
      city: 'Bengaluru',
    },
    {
      id: 'lead-2',
      name: 'Gaurav Aggarwal',
      org: 'Aggarwal Pharma Agencies',
      stage: 'COMMERCIAL_TERMS',
      val: '₹18,00,000/yr',
      assigned: 'Er. Rajesh Bhardwaj',
      city: 'Ludhiana',
    },
    {
      id: 'lead-3',
      name: 'Dr. K. N. Pandey',
      org: 'Varanasi Ayurvedic Hospital',
      stage: 'LEAD_NEW',
      val: '₹12,00,000/yr',
      assigned: 'Field Sales',
      city: 'Varanasi',
    },
  ]);

  // Warehouses
  const warehouses = [
    {
      name: 'Solan Central Manufacturing Plant & Bonded Depot',
      code: 'WH-SLN-HQ',
      boxes: '34,000 / 50,000',
      occupancy: '68%',
      city: 'Solan, Himachal Pradesh',
      primary: true,
    },
    {
      name: 'North Zone Fulfillment Center (Delhi NCR)',
      code: 'WH-DEL-HUB',
      boxes: '13,500 / 25,000',
      occupancy: '54%',
      city: 'New Delhi',
      primary: false,
    },
    {
      name: 'West Zone Logistics Depot (Bhiwandi)',
      code: 'WH-MUM-BHW',
      boxes: '12,600 / 30,000',
      occupancy: '42%',
      city: 'Bhiwandi, Maharashtra',
      primary: false,
    },
  ];

  // Inter-warehouse transfers
  const transfers = [
    {
      trfNo: 'TRF-2026-0044',
      from: 'WH-SLN-HQ',
      to: 'WH-DEL-HUB',
      sku: 'AARV-PGO-100',
      batch: 'PGO-2026-B04',
      units: '480 units (20 boxes)',
      status: 'IN TRANSIT',
      transporter: 'Himachal Express Cargo',
    },
  ];

  // Purchasing Suppliers & POs
  const purchaseOrders = [
    {
      poNo: 'PO-2026-1102',
      vendor: 'Shekhawati Herbal Agro Farms',
      item: 'Nagori Ashwagandha Roots (1,500 kg) & Shuddha Guggulu (600 kg)',
      amount: '₹10,08,000',
      status: 'COMPLETED (QC PASSED)',
      date: '10 Nov 2026',
    },
    {
      poNo: 'PO-2026-1144',
      vendor: 'Hindustan Amber Glass Containers',
      item: '10,000 Amber Glass Bottles 100ml with Child-Resistant Caps',
      amount: '₹1,71,100',
      status: 'ISSUED',
      date: '20 Nov 2026',
    },
  ];

  // Marketing Campaigns
  const campaigns = [
    {
      name: 'Winter Joint Mobility WhatsApp Broadcast',
      channel: 'WHATSAPP',
      target: 'Chronic Joint Pain Segment',
      sent: '2,450 sent',
      orders: '184 orders (₹2,12,500)',
      status: 'COMPLETED',
    },
    {
      name: 'B2B Stockist Early Bird Winter Order Scheme',
      channel: 'EMAIL',
      target: '380 Authorized Dealers',
      sent: 'Scheduled Nov 25',
      orders: 'Pending',
      status: 'SCHEDULED',
    },
  ];

  const handleUpdateOrderStatus = (id: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    );
    addToast(`Order status updated to ${newStatus}`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1.5 flex flex-wrap gap-1">
        {[
          { id: 'oms', label: 'Order Management (OMS)', icon: Package },
          { id: 'crm', label: 'CRM & Sales Funnel', icon: Users },
          { id: 'erp', label: 'Purchasing & Vendors', icon: Building2 },
          { id: 'warehouses', label: 'Multi-Warehouse & Transfers', icon: Truck },
          { id: 'finance', label: 'Finance & GST Reports', icon: DollarSign },
          { id: 'marketing', label: 'Marketing & Campaigns', icon: Tag },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = subTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                isActive
                  ? 'bg-brand-900 text-white shadow-sm'
                  : 'text-gray-600 hover:text-brand-900 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. Order Management System */}
      {subTab === 'oms' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4 bg-gray-50/50">
            <div>
              <h3 className="font-bold text-base text-gray-900">Unified Order Management System (OMS)</h3>
              <p className="text-xs text-gray-500">
                Live oversight of online retail checkout and wholesale B2B dealer dispatches.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="http://localhost:5000/api/v1/reports/gst-sales"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export GSTR-1 Sales CSV</span>
              </a>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 uppercase font-bold tracking-wider border-b border-gray-200">
                <tr>
                  <th className="py-3 px-4">Order Ref</th>
                  <th className="py-3 px-4">Customer / Partner</th>
                  <th className="py-3 px-4">Channel</th>
                  <th className="py-3 px-4 text-right">Amount (₹)</th>
                  <th className="py-3 px-4">Payment & Logistics</th>
                  <th className="py-3 px-4 text-center">Lifecycle Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-gray-50/50 transition">
                    <td className="py-4 px-4 font-bold text-gray-900">
                      #{ord.orderNumber}
                      <p className="text-[11px] text-gray-400 font-normal">{ord.date}</p>
                    </td>
                    <td className="py-4 px-4 font-semibold text-gray-800">{ord.customer}</td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-700">
                        {ord.type}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right font-extrabold text-brand-900 text-sm">
                      ₹{ord.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-gray-800 font-semibold">{ord.payment}</p>
                      <p className="text-[11px] text-gray-500">{ord.courier}</p>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          ord.status === 'SHIPPED' || ord.status === 'DISPATCHED'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right space-x-2">
                      <a
                        href={`http://localhost:5000/api/v1/orders/${ord.id}/invoice`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-brand-900 hover:underline font-bold text-[11px]"
                      >
                        Invoice
                      </a>
                      <a
                        href={`http://localhost:5000/api/v1/orders/${ord.id}/packing-slip`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-600 hover:underline font-semibold text-[11px]"
                      >
                        Packing Slip
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. CRM & Sales Funnel */}
      {subTab === 'crm' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-base text-gray-900">Ayurvedic Sales Pipeline & Clinic Outreaches</h3>
              <p className="text-xs text-gray-500">
                Track doctor clinic onboarding, institutional hospital tenders, and PCD franchise conversion stages.
              </p>
            </div>
            <Button
              onClick={() => addToast('New CRM lead capture modal opened.', 'info')}
              className="bg-brand-900 text-white text-xs font-bold"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Enroll Healthcare Lead
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {leads.map((l) => (
              <div key={l.id} className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                      {l.stage}
                    </span>
                    <span className="font-bold text-xs text-brand-900">{l.val}</span>
                  </div>
                  <h4 className="font-bold text-sm text-gray-900">{l.name}</h4>
                  <p className="text-xs text-gray-600 mt-0.5">{l.org} • {l.city}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200 flex items-center justify-between text-[11px] text-gray-500">
                  <span>Assigned: <strong>{l.assigned}</strong></span>
                  <button
                    onClick={() => addToast(`Advancing ${l.name} to next stage...`, 'success')}
                    className="text-brand-900 font-bold hover:underline"
                  >
                    Advance Stage →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. ERP Purchasing & Suppliers */}
      {subTab === 'erp' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-base text-gray-900">Botanical Raw Material Procurement & Purchase Orders</h3>
              <p className="text-xs text-gray-500">
                Manage farm gatherers, amber glass suppliers, and laboratory Certificates of Analysis (CoA).
              </p>
            </div>
            <Button
              onClick={() => addToast('Opening Purchase Order generation wizard...', 'info')}
              className="bg-brand-900 text-white text-xs font-bold"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Generate Factory PO
            </Button>
          </div>

          <div className="space-y-4">
            {purchaseOrders.map((po, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-gray-900">{po.poNo}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {po.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-700 font-semibold mt-1">Vendor: {po.vendor}</p>
                  <p className="text-xs text-gray-500">{po.item}</p>
                </div>
                <div className="text-right">
                  <p className="text-base font-extrabold text-brand-900">{po.amount}</p>
                  <p className="text-[11px] text-gray-400">Issued: {po.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Multi-Warehouse & Transfers */}
      {subTab === 'warehouses' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-base text-gray-900 mb-4">Multi-Warehouse Depots</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {warehouses.map((w, idx) => (
                <div key={idx} className={`p-4 rounded-xl border ${w.primary ? 'border-brand-900/30 bg-emerald-50/20' : 'border-gray-200 bg-gray-50/50'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs text-gray-500">{w.code}</span>
                    {w.primary && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        PRIMARY PLANT
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm text-gray-900">{w.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{w.city}</p>
                  <div className="mt-4 pt-3 border-t border-gray-200/60 text-xs">
                    <span className="text-gray-400">Current Occupancy:</span>
                    <p className="font-bold text-gray-900">{w.boxes} boxes ({w.occupancy})</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transfers */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base text-gray-900">Inter-Warehouse Stock Transfers</h3>
              <Button
                onClick={() => addToast('Opening inter-warehouse transfer dispatch form...', 'info')}
                className="bg-brand-900 text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4 mr-1.5" />
                Dispatch Transfer
              </Button>
            </div>
            <div className="space-y-3">
              {transfers.map((t, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-gray-900">{t.trfNo}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">
                        {t.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-700 font-semibold mt-1">
                      {t.from} → <strong>{t.to}</strong>
                    </p>
                    <p className="text-xs text-gray-500">
                      Batch: {t.batch} • {t.units} via {t.transporter}
                    </p>
                  </div>
                  <Button
                    onClick={() => addToast(`Stock Transfer ${t.trfNo} verified and received at destination depot!`, 'success')}
                    variant="outline"
                    className="text-xs"
                  >
                    Confirm Goods Receipt
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. Finance & GST Reports */}
      {subTab === 'finance' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-base text-gray-900 mb-1">Executive Financial Dashboard & GST Tax Slabs</h3>
          <p className="text-xs text-gray-500 mb-6">
            Net revenue, manufacturing operating expenses, and GSTR-1 vs GSTR-3B input credit calculations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
              <span className="text-xs text-gray-400">Total Gross Sales</span>
              <p className="text-xl font-extrabold text-gray-900 mt-1">₹34,92,000</p>
              <span className="text-[11px] text-emerald-600 font-semibold">Retail + B2B Wholesale</span>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
              <span className="text-xs text-gray-400">Total Operating Expenses</span>
              <p className="text-xl font-extrabold text-amber-700 mt-1">₹12,69,500</p>
              <span className="text-[11px] text-gray-500">Raw Herbs, Packaging, Freight</span>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <span className="text-xs text-emerald-700 font-semibold">Net Operating Profit</span>
              <p className="text-xl font-extrabold text-brand-900 mt-1">₹22,22,500</p>
              <span className="text-[11px] text-emerald-600 font-bold">63.6% Net Margin</span>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
              <span className="text-xs text-gray-400">Net GST Output Tax Payable</span>
              <p className="text-xl font-extrabold text-gray-900 mt-1">₹91,840</p>
              <span className="text-[11px] text-gray-500">After Input Tax Credit (ITC)</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="http://localhost:5000/api/v1/reports/gst-sales"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-900 text-white text-xs font-bold hover:bg-brand-800"
            >
              <Download className="w-3.5 h-3.5" />
              Download GSTR-1 Sales Report (CSV)
            </a>
            <a
              href="http://localhost:5000/api/v1/reports/inventory-valuation"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50"
            >
              <Download className="w-3.5 h-3.5" />
              Download Inventory Valuation Report (CSV)
            </a>
            <a
              href="http://localhost:5000/api/v1/reports/dealer-ledger"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50"
            >
              <Download className="w-3.5 h-3.5" />
              Download B2B Dealer Ledger (CSV)
            </a>
          </div>
        </div>
      )}

      {/* 6. Marketing & Campaigns */}
      {subTab === 'marketing' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-base text-gray-900">Healthcare Marketing & Broadcast Campaigns</h3>
              <p className="text-xs text-gray-500">
                Deploy dosage reminder broadcasts on WhatsApp Business, SMS alerts, and promotional coupons.
              </p>
            </div>
            <Button
              onClick={() => addToast('Opening WhatsApp Campaign Dispatcher...', 'info')}
              className="bg-brand-900 text-white text-xs font-bold"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Launch Campaign
            </Button>
          </div>

          <div className="space-y-4">
            {campaigns.map((c, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-gray-900">{c.name}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {c.channel}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Audience: <strong>{c.target}</strong></p>
                  <p className="text-xs text-gray-500">{c.sent} • Result: {c.orders}</p>
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
