'use client';

import React, { useState } from 'react';
import {
  Globe,
  TrendingUp,
  Users,
  DollarSign,
  PackageCheck,
  Truck,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  MapPin,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/lib/store';

export default function DistributorPortalPage() {
  const { addToast } = useCartStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'dealers' | 'territories' | 'factory_orders'>('overview');

  const distributor = {
    code: 'DIST-NZ-01',
    companyName: 'Apex Health Logistics & C&F Agency',
    contactPerson: 'Anurag Kashyap',
    commissionRate: 6.5,
    activeDealers: 42,
    mtdVolume: 2450000,
    accumulatedCommission: 159250,
    territories: [
      'Delhi NCR Hub (New Delhi, Noida, Gurugram, Ghaziabad)',
      'Punjab Tri-City (Chandigarh, Mohali, Ludhiana)',
      'Himachal Pradesh Home Territory (Solan, Shimla, Mandi)',
      'Haryana North (Faridabad, Karnal, Panipat)',
    ],
  };

  const territoryData = [
    {
      territory: 'Delhi NCR Hub',
      activeDealers: 18,
      mtdSales: 1120000,
      ytdSales: 12450000,
      topProduct: 'AARV Paralytic Go Oil (100ml)',
      growth: '+18.4%',
    },
    {
      territory: 'Punjab & Chandigarh Tri-City',
      activeDealers: 14,
      mtdSales: 840000,
      ytdSales: 9100000,
      topProduct: 'AARV Ashwagandha Supreme',
      growth: '+14.2%',
    },
    {
      territory: 'Himachal Pradesh Home Territory',
      activeDealers: 10,
      mtdSales: 490000,
      ytdSales: 5400000,
      topProduct: 'AARV Piles Free Herbal Capsules',
      growth: '+11.8%',
    },
  ];

  const assignedDealers = [
    {
      id: 'dlr-101',
      code: 'DLR-HP-001',
      name: 'Himalayan Ayur Medicos & Stockists',
      city: 'Solan, HP',
      tier: 'PLATINUM',
      mtdPurchase: 145000,
      status: 'ACTIVE',
    },
    {
      id: 'dlr-102',
      code: 'DLR-DL-004',
      name: 'Capital Pharma Distributors & Retailers',
      city: 'Delhi NCR',
      tier: 'GOLD',
      mtdPurchase: 98000,
      status: 'ACTIVE',
    },
    {
      id: 'dlr-103',
      code: 'DLR-PB-009',
      name: 'Aggarwal Pharma & Surgical Agencies',
      city: 'Ludhiana, Punjab',
      tier: 'GOLD',
      mtdPurchase: 112000,
      status: 'ACTIVE',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Distributor Executive Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-brand-900 to-gray-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600/30 border border-emerald-400/40 flex items-center justify-center">
                <Globe className="w-7 h-7 text-emerald-300" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{distributor.companyName}</h1>
                <p className="text-xs text-gray-300 mt-0.5">
                  Distributor ID: <strong>{distributor.code}</strong> • Regional Super-Stockist ({distributor.commissionRate}% Override Margin)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                onClick={() => addToast('Opening factory truckload requisition dialog...', 'info')}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
              >
                <Truck className="w-4 h-4 mr-1.5" />
                Factory Replenishment PO
              </Button>
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10 text-xs">
            <div className="bg-white/5 p-4 rounded-xl">
              <div className="flex items-center justify-between text-gray-400">
                <span>Month-to-Date Territory Sales</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-extrabold text-white mt-1">₹{distributor.mtdVolume.toLocaleString('en-IN')}</p>
              <span className="text-[11px] text-emerald-400 font-semibold mt-1 inline-block">↑ 16.8% vs last month</span>
            </div>

            <div className="bg-white/5 p-4 rounded-xl">
              <div className="flex items-center justify-between text-gray-400">
                <span>Active Dealers & Chemists</span>
                <Users className="w-4 h-4 text-blue-400" />
              </div>
              <p className="text-2xl font-extrabold text-white mt-1">{distributor.activeDealers} Stockists</p>
              <span className="text-[11px] text-blue-300 font-semibold mt-1 inline-block">Across 4 Sub-Territories</span>
            </div>

            <div className="bg-white/5 p-4 rounded-xl border border-emerald-500/30 bg-emerald-900/20">
              <div className="flex items-center justify-between text-emerald-300 font-semibold">
                <span>Accrued Commission ({distributor.commissionRate}%)</span>
                <DollarSign className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-extrabold text-emerald-400 mt-1">
                ₹{distributor.accumulatedCommission.toLocaleString('en-IN')}
              </p>
              <span className="text-[11px] text-emerald-300 mt-1 inline-block">Disbursed on 1st of every month</span>
            </div>
          </div>
        </div>

        {/* Portal Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1 mb-8 flex flex-wrap gap-1">
          {[
            { id: 'overview', label: 'Territory Performance Matrix', icon: TrendingUp },
            { id: 'dealers', label: 'Authorized Dealers Under Supervision', icon: Users },
            { id: 'territories', label: 'Assigned Regional Boundaries', icon: MapPin },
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

        {/* Tab 1: Territory Performance */}
        {activeTab === 'overview' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50/50">
              <h3 className="font-bold text-base text-gray-900">Northern Zone Regional Sales Breakdown</h3>
              <p className="text-xs text-gray-500">Live wholesale volume across your franchised distribution belt.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-600 uppercase font-bold tracking-wider border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">Territory Zone</th>
                    <th className="py-3 px-4 text-center">Active Stockists</th>
                    <th className="py-3 px-4 text-right">MTD Volume (₹)</th>
                    <th className="py-3 px-4 text-right">YTD Volume (₹)</th>
                    <th className="py-3 px-4">Top Fast-Moving SKU</th>
                    <th className="py-3 px-4 text-center">Growth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {territoryData.map((t, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition">
                      <td className="py-4 px-4 font-bold text-gray-900 text-sm">{t.territory}</td>
                      <td className="py-4 px-4 text-center">{t.activeDealers}</td>
                      <td className="py-4 px-4 text-right font-extrabold text-brand-900">
                        ₹{t.mtdSales.toLocaleString('en-IN')}
                      </td>
                      <td className="py-4 px-4 text-right text-gray-600">
                        ₹{t.ytdSales.toLocaleString('en-IN')}
                      </td>
                      <td className="py-4 px-4 text-emerald-800 font-semibold">{t.topProduct}</td>
                      <td className="py-4 px-4 text-center text-emerald-600 font-bold">{t.growth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Assigned Dealers */}
        {activeTab === 'dealers' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50/50">
              <h3 className="font-bold text-base text-gray-900">Assigned Retail Stockists & Chemists</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {assignedDealers.map((d) => (
                <div key={d.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">{d.name}</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        {d.tier}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Code: {d.code} • City: {d.city}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">MTD Lifting</p>
                    <p className="text-sm font-bold text-brand-900">₹{d.mtdPurchase.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Territories */}
        {activeTab === 'territories' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-base text-gray-900 mb-4">Official Super-Stockist Territory Contract</h3>
            <div className="space-y-3">
              {distributor.territories.map((t, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 flex items-center gap-3 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="font-semibold text-gray-800">{t}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
