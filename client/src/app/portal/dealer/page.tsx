'use client';

import React, { useState } from 'react';
import {
  Building2,
  FileSpreadsheet,
  Download,
  CreditCard,
  Truck,
  PackageCheck,
  AlertCircle,
  FileCheck,
  Plus,
  Minus,
  CheckCircle2,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/lib/store';

export default function DealerPortalPage() {
  const { addToast } = useCartStore();
  const [activeTab, setActiveTab] = useState<'matrix' | 'orders' | 'collaterals' | 'ledger'>('matrix');

  // Dealer Profile
  const dealer = {
    dealerCode: 'DLR-HP-001',
    companyName: 'Himalayan Ayur Medicos & Stockists',
    contactPerson: 'Rajeev Singhania',
    tier: 'PLATINUM',
    discountMargin: 45,
    creditLimit: 500000,
    outstandingBalance: 124500,
    availableCredit: 375500,
    creditDays: 30,
    gstNumber: '02AABCS8891H1Z2',
    dlNumber: 'HP-SOL-2024-DLR-1092',
  };

  // Bulk Ordering Matrix Products
  const [catalog, setCatalog] = useState([
    {
      id: 'prod-1',
      name: 'AARV Paralytic Go Oil (100ml)',
      sku: 'AARV-PGO-100',
      unitsPerCarton: 24,
      mrpPerUnit: 599,
      wholesaleRate: 329.45, // 45% Platinum Margin
      cartonCount: 2,
    },
    {
      id: 'prod-4',
      name: 'AARV Ashwagandha Supreme (60 Caps)',
      sku: 'AARV-ASH-60',
      unitsPerCarton: 24,
      mrpPerUnit: 499,
      wholesaleRate: 274.45,
      cartonCount: 1,
    },
    {
      id: 'prod-2',
      name: 'AARV Piles Free Herbal Capsules (60 Caps)',
      sku: 'AARV-PFC-60',
      unitsPerCarton: 24,
      mrpPerUnit: 849,
      wholesaleRate: 466.95,
      cartonCount: 0,
    },
  ]);

  const handleUpdateCartons = (id: string, delta: number) => {
    setCatalog((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newCount = Math.max(0, item.cartonCount + delta);
          return { ...item, cartonCount: newCount };
        }
        return item;
      })
    );
  };

  // Calculate live order totals
  const totalCartons = catalog.reduce((acc, it) => acc + it.cartonCount, 0);
  const totalUnits = catalog.reduce((acc, it) => acc + it.cartonCount * it.unitsPerCarton, 0);
  const subtotal = catalog.reduce(
    (acc, it) => acc + it.cartonCount * it.unitsPerCarton * it.wholesaleRate,
    0
  );
  const gstAmount = Math.round(subtotal * 0.05 * 100) / 100; // 5% Ayush GST
  const grandTotal = Math.round((subtotal + gstAmount) * 100) / 100;

  const handlePlaceBulkOrder = () => {
    if (totalUnits === 0) {
      addToast('Please select at least one Master Carton to place an order.', 'error');
      return;
    }
    if (grandTotal > dealer.availableCredit) {
      addToast(
        `Order total (₹${grandTotal}) exceeds available credit (₹${dealer.availableCredit}). Please select Advance RTGS or settle outstanding dues.`,
        'error'
      );
      return;
    }
    addToast(
      `Wholesale Order Placed! PO #${Date.now().toString().slice(-6)} confirmed for ₹${grandTotal}. Dispatched from Solan Central Depot.`,
      'success'
    );
  };

  const collaterals = [
    {
      title: 'AARV Master Product Catalogue & Clinical Trial Compendium 2026',
      size: '14.2 MB',
      type: 'PDF',
      category: 'Visual Aid',
    },
    {
      title: 'Authorized Dealer Net B2B Rate Contract & Trade Scheme (Q4 2026)',
      size: '1.8 MB',
      type: 'PDF',
      category: 'Price List',
    },
    {
      title: 'WHO-GMP, Ayush License & NABL Heavy Metal Clearances',
      size: '3.4 MB',
      type: 'PDF',
      category: 'Regulatory Certificates',
    },
    {
      title: 'Medical Clinic Standee Banners & Flip Charts',
      size: '28.5 MB',
      type: 'ZIP',
      category: 'Doctor Clinic Materials',
    },
  ];

  const pastOrders = [
    {
      id: 'blk-ord-1',
      orderNo: 'AARV-B2B-2026-081',
      date: '21 Nov 2026',
      cartons: 9,
      units: 216,
      amount: 69175.26,
      status: 'DISPATCHED',
      warehouse: 'Central Solan Finished Goods Warehouse',
    },
    {
      id: 'blk-ord-2',
      orderNo: 'AARV-B2B-2026-042',
      date: '28 Oct 2026',
      cartons: 15,
      units: 360,
      amount: 114250.0,
      status: 'DELIVERED',
      warehouse: 'Central Solan Finished Goods Warehouse',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Dealer Executive Banner */}
        <div className="bg-gradient-to-r from-gray-900 via-brand-900 to-emerald-950 rounded-2xl p-6 sm:p-8 text-white shadow-xl mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <Building2 className="w-8 h-8 text-emerald-400" />
                <div>
                  <h1 className="text-2xl font-bold">{dealer.companyName}</h1>
                  <p className="text-xs text-gray-300">
                    Dealer Code: <strong>{dealer.dealerCode}</strong> • GSTIN: {dealer.gstNumber} • D.L.: {dealer.dlNumber}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
                {dealer.tier} TIER ({dealer.discountMargin}% WHOLESALE MARGIN)
              </span>
            </div>
          </div>

          {/* Credit & Financial Ledger Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10 text-xs">
            <div className="bg-white/5 p-3.5 rounded-xl">
              <p className="text-gray-400">Total Credit Limit</p>
              <p className="text-lg font-bold text-white mt-1">₹{dealer.creditLimit.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-white/5 p-3.5 rounded-xl">
              <p className="text-gray-400">Outstanding Balance</p>
              <p className="text-lg font-bold text-amber-300 mt-1">₹{dealer.outstandingBalance.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-white/5 p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-900/20">
              <p className="text-emerald-300 font-semibold">Available Credit Buffer</p>
              <p className="text-lg font-bold text-emerald-400 mt-1">₹{dealer.availableCredit.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-white/5 p-3.5 rounded-xl">
              <p className="text-gray-400">Credit Payment Terms</p>
              <p className="text-lg font-bold text-white mt-1">{dealer.creditDays} Days Net</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1 mb-8 flex flex-wrap gap-1">
          {[
            { id: 'matrix', label: 'Quick Bulk Order Matrix', icon: Layers },
            { id: 'orders', label: 'Wholesale Dispatch Orders', icon: Truck },
            { id: 'collaterals', label: 'Marketing Collaterals & Price Lists', icon: FileSpreadsheet },
            { id: 'ledger', label: 'B2B Account Ledger', icon: CreditCard },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-900 text-white shadow-sm'
                    : 'text-gray-600 hover:text-brand-900 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Quick Bulk Order Matrix */}
        {activeTab === 'matrix' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                <h3 className="font-bold text-base text-gray-900">Master Carton Wholesale Order Matrix</h3>
                <p className="text-xs text-gray-500">
                  Select carton quantities (24 bottles/capsules per master carton). Rates reflect your 45% Platinum Wholesale Margin.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 text-gray-600 uppercase font-bold tracking-wider border-b border-gray-200">
                    <tr>
                      <th className="py-3 px-4">Formulation & SKU</th>
                      <th className="py-3 px-4 text-center">Master Carton Pack</th>
                      <th className="py-3 px-4 text-right">MRP per Unit</th>
                      <th className="py-3 px-4 text-right">Net Dealer Rate (45% OFF)</th>
                      <th className="py-3 px-4 text-center">Cartons</th>
                      <th className="py-3 px-4 text-right">Total Units</th>
                      <th className="py-3 px-4 text-right">Line Total (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {catalog.map((prod) => (
                      <tr key={prod.id} className="hover:bg-gray-50/50 transition">
                        <td className="py-4 px-4">
                          <p className="font-bold text-gray-900 text-sm">{prod.name}</p>
                          <span className="text-[11px] text-gray-400">SKU: {prod.sku} | HSN: 30049011</span>
                        </td>
                        <td className="py-4 px-4 text-center text-gray-600">
                          {prod.unitsPerCarton} units/box
                        </td>
                        <td className="py-4 px-4 text-right text-gray-400 line-through">
                          ₹{prod.mrpPerUnit}
                        </td>
                        <td className="py-4 px-4 text-right font-extrabold text-brand-900 text-sm">
                          ₹{prod.wholesaleRate.toFixed(2)}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleUpdateCartons(prod.id, -1)}
                              className="w-7 h-7 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center font-bold text-gray-900">{prod.cartonCount}</span>
                            <button
                              onClick={() => handleUpdateCartons(prod.id, 1)}
                              className="w-7 h-7 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right font-semibold text-gray-700">
                          {prod.cartonCount * prod.unitsPerCarton} units
                        </td>
                        <td className="py-4 px-4 text-right font-extrabold text-gray-900 text-sm">
                          ₹{(prod.cartonCount * prod.unitsPerCarton * prod.wholesaleRate).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Order Checkout Footer */}
              <div className="p-6 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <p className="text-xs text-gray-600">
                    Order Summary: <strong>{totalCartons} Cartons</strong> ({totalUnits} finished formulation units)
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Taxable Subtotal: ₹{subtotal.toFixed(2)} + 5% Ayush GST: ₹{gstAmount.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-xs text-gray-500 uppercase font-bold">Total Net Billing</span>
                    <p className="text-2xl font-black text-brand-900">₹{grandTotal.toLocaleString('en-IN')}</p>
                  </div>
                  <Button
                    onClick={handlePlaceBulkOrder}
                    className="bg-brand-900 hover:bg-brand-800 text-white font-bold px-6 py-2.5 text-sm"
                  >
                    Confirm & Dispatch PO
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Orders */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50/50">
              <h3 className="font-bold text-base text-gray-900">B2B Wholesale Dispatch History</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {pastOrders.map((ord) => (
                <div key={ord.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">{ord.orderNo}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">
                        {ord.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Ordered on {ord.date} • {ord.cartons} Cartons ({ord.units} units) • Dispatched from {ord.warehouse}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-sm font-bold text-gray-900">₹{ord.amount.toLocaleString('en-IN')}</span>
                      <p className="text-[11px] text-gray-400">Payment: 30-Day Credit</p>
                    </div>
                    <Button variant="outline" className="text-xs">
                      <Download className="w-3.5 h-3.5 mr-1" />
                      Invoice
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Marketing Collaterals */}
        {activeTab === 'collaterals' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collaterals.map((c, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                    {c.category} • {c.type}
                  </span>
                  <h4 className="font-bold text-sm text-gray-900 mt-2">{c.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">File size: {c.size}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <Button
                    onClick={() => addToast(`Downloading ${c.title}...`, 'success')}
                    variant="outline"
                    className="w-full text-xs font-semibold text-brand-900 border-brand-900/30 hover:bg-brand-50"
                  >
                    <Download className="w-3.5 h-3.5 mr-1.5" />
                    Download Asset
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Ledger */}
        {activeTab === 'ledger' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-base text-gray-900 mb-4">Financial Account Statement & Credit Terms</h3>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-600 space-y-2">
              <p>• <strong>Credit Cycle:</strong> 30 Days Net from date of Solan plant dispatch.</p>
              <p>• <strong>Payment Mode:</strong> NEFT / RTGS to AARV Pharmaceutical ICICI Escrow Account (IFSC: ICIC0000102).</p>
              <p>• <strong>Direct Support Desk:</strong> Contact Accounts Officer at +91 94180 55432 for ledger reconciliation.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
