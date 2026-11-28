'use client';

import React from 'react';
import {
  Package,
  Layers,
  Inbox,
  Briefcase,
  Users2,
  Warehouse,
  TrendingUp,
  AlertTriangle,
  PlusCircle,
  UploadCloud,
  FilePlus,
  Database,
  ArrowUpRight,
  ShieldAlert,
  Clock,
  Sparkles,
} from 'lucide-react';
import { AdminTab } from './AdminSidebar';

interface DashboardOverviewProps {
  metrics: {
    summary: {
      totalProducts: number;
      totalCategories: number;
      totalConcerns: number;
      totalEnquiries: number;
      totalApplications: number;
      totalDealers: number;
      lowStockCount: number;
      totalInventoryUnits: number;
      totalInventoryValue: number;
      monthlyVisitors: number;
      ordersThisMonth: number;
    };
    charts: {
      monthlyVisitors: Array<{ month: string; visitors: number }>;
      enquiriesTrend: Array<{ week: string; inquiries: number }>;
      categoryDistribution: Array<{ name: string; percentage: number }>;
    };
    recentActivities: Array<{
      id: string;
      action: string;
      module: string;
      details: string;
      createdAt: string;
      userEmail: string;
    }>;
  };
  onNavigateTab: (tab: AdminTab) => void;
  onOpenAddProduct: () => void;
  onQuickBackup: () => void;
}

export function DashboardOverview({
  metrics,
  onNavigateTab,
  onOpenAddProduct,
  onQuickBackup,
}: DashboardOverviewProps) {
  const { summary, charts, recentActivities } = metrics;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Low-Stock Warning Banner if any */}
      {summary.lowStockCount > 0 && (
        <div className="bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-transparent border-l-4 border-rose-500 bg-white p-5 rounded-2xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-rose-100 text-rose-700">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900">
                Low Stock Threshold Alert ({summary.lowStockCount} Formulations Critical)
              </h4>
              <p className="text-xs text-neutral-600">
                AARV Liveramrit DS Syrup & AARV Pileflix are below warehouse safety stock level (15 units).
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('inventory')}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-sm shrink-0"
          >
            Review Batches
          </button>
        </div>
      )}

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Total Products */}
        <div
          onClick={() => onNavigateTab('products')}
          className="bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-sm hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Active Catalog
            </span>
            <div className="p-2 rounded-2xl bg-brand-50 text-brand-700 group-hover:bg-brand-700 group-hover:text-white transition-colors">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-extrabold text-neutral-900 font-serif">
              {summary.totalProducts}
            </span>
            <span className="text-[11px] font-bold text-emerald-600 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> 8 Classical
            </span>
          </div>
          <p className="text-[11px] text-neutral-400">100% AYUSH & GMP standardized</p>
        </div>

        {/* Inventory Stock Units */}
        <div
          onClick={() => onNavigateTab('inventory')}
          className="bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-sm hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Warehouse Stock
            </span>
            <div className="p-2 rounded-2xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
              <Warehouse className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-extrabold text-neutral-900 font-serif">
              {summary.totalInventoryUnits}
            </span>
            <span className="text-[11px] font-bold text-emerald-600">
              ₹{(summary.totalInventoryValue / 1000).toFixed(0)}k Val
            </span>
          </div>
          <p className="text-[11px] text-neutral-400">Solan Central Pharma Facility</p>
        </div>

        {/* Inbound Enquiries */}
        <div
          onClick={() => onNavigateTab('enquiries')}
          className="bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-sm hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Inquiries & Leads
            </span>
            <div className="p-2 rounded-2xl bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition-colors">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-extrabold text-neutral-900 font-serif">
              {summary.totalEnquiries}
            </span>
            <span className="text-[11px] font-bold text-blue-600">+4 Today</span>
          </div>
          <p className="text-[11px] text-neutral-400">Doctors, clinics, institutional</p>
        </div>

        {/* B2B Dealers */}
        <div
          onClick={() => onNavigateTab('enquiries')}
          className="bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-sm hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              B2B Stockists
            </span>
            <div className="p-2 rounded-2xl bg-amber-50 text-amber-700 group-hover:bg-amber-700 group-hover:text-white transition-colors">
              <Users2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-extrabold text-neutral-900 font-serif">
              {summary.totalDealers}
            </span>
            <span className="text-[11px] font-bold text-amber-600">Pan-India</span>
          </div>
          <p className="text-[11px] text-neutral-400">Wholesale & institutional channel</p>
        </div>
      </div>

      {/* Quick Action Bar */}
      <div className="bg-brand-950 text-white rounded-3xl p-6 sm:p-7 border border-brand-900 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-l from-gold-500/10 to-transparent pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-brand-800 text-gold-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Operations Control</span>
            </div>
            <h3 className="text-lg font-bold text-white font-serif">
              Executive Fast Actions
            </h3>
            <p className="text-xs text-neutral-400 max-w-xl">
              Rapidly publish herbal formulation batches, upload offline banners, add Ayurvedic research articles, or create offline database snapshots.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenAddProduct}
              className="px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-brand-950 font-bold text-xs flex items-center gap-2 shadow-md transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Formulation</span>
            </button>
            <button
              onClick={() => onNavigateTab('settings')}
              className="px-4 py-2.5 rounded-xl bg-brand-800 hover:bg-brand-700 text-white font-bold text-xs flex items-center gap-2 transition-all border border-brand-700"
            >
              <UploadCloud className="w-4 h-4 text-emerald-400" />
              <span>Manage Banners</span>
            </button>
            <button
              onClick={() => onNavigateTab('settings')}
              className="px-4 py-2.5 rounded-xl bg-brand-800 hover:bg-brand-700 text-white font-bold text-xs flex items-center gap-2 transition-all border border-brand-700"
            >
              <FilePlus className="w-4 h-4 text-blue-400" />
              <span>Write Article</span>
            </button>
            <button
              onClick={onQuickBackup}
              className="px-4 py-2.5 rounded-xl bg-brand-900 hover:bg-brand-800 text-gold-300 font-bold text-xs flex items-center gap-2 transition-all border border-gold-600/30"
            >
              <Database className="w-4 h-4 text-gold-400" />
              <span>Snapshot DB</span>
            </button>
          </div>
        </div>
      </div>

      {/* Analytics & SVG Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visitors Area Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-neutral-900">
                Monthly Web Reach & Patient Engagement
              </h4>
              <p className="text-xs text-neutral-500">
                Cumulative visitors across consultation & product portals
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              34,820 Monthly
            </span>
          </div>

          {/* SVG Area Chart */}
          <div className="h-60 w-full relative pt-4">
            <svg viewBox="0 0 500 180" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="visitorGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2E7D32" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#2E7D32" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="80" x2="500" y2="80" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="130" x2="500" y2="130" stroke="#f1f5f9" strokeWidth="1" />

              {/* Area Path */}
              <path
                d="M 30,140 Q 110,120 190,95 T 350,60 T 470,30 L 470,170 L 30,170 Z"
                fill="url(#visitorGrad)"
              />
              {/* Curve Line */}
              <path
                d="M 30,140 Q 110,120 190,95 T 350,60 T 470,30"
                fill="none"
                stroke="#2E7D32"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Data Points */}
              <circle cx="30" cy="140" r="4.5" fill="#2E7D32" stroke="#ffffff" strokeWidth="2" />
              <circle cx="110" cy="120" r="4.5" fill="#2E7D32" stroke="#ffffff" strokeWidth="2" />
              <circle cx="190" cy="95" r="4.5" fill="#2E7D32" stroke="#ffffff" strokeWidth="2" />
              <circle cx="270" cy="80" r="4.5" fill="#2E7D32" stroke="#ffffff" strokeWidth="2" />
              <circle cx="350" cy="60" r="4.5" fill="#2E7D32" stroke="#ffffff" strokeWidth="2" />
              <circle cx="470" cy="30" r="5.5" fill="#C5A059" stroke="#ffffff" strokeWidth="2.5" />

              {/* Labels */}
              <text x="30" y="165" fontSize="10" fill="#94a3b8" textAnchor="middle">Jun</text>
              <text x="110" y="165" fontSize="10" fill="#94a3b8" textAnchor="middle">Jul</text>
              <text x="190" y="165" fontSize="10" fill="#94a3b8" textAnchor="middle">Aug</text>
              <text x="270" y="165" fontSize="10" fill="#94a3b8" textAnchor="middle">Sep</text>
              <text x="350" y="165" fontSize="10" fill="#94a3b8" textAnchor="middle">Oct</text>
              <text x="470" y="165" fontSize="10" fill="#2E7D32" fontWeight="bold" textAnchor="middle">Nov (Peak)</text>
            </svg>
          </div>
        </div>

        {/* Category Share Distribution */}
        <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm space-y-5 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-neutral-900">Formulation Categories</h4>
            <p className="text-xs text-neutral-500">Distribution across classical indications</p>
          </div>

          {/* Donut Simulation */}
          <div className="flex items-center justify-center py-2">
            <div className="relative w-36 h-36">
              <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                <circle cx="18" cy="18" r="14" fill="none" stroke="#e2e8f0" strokeWidth="4" />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#2E7D32"
                  strokeWidth="4.5"
                  strokeDasharray="35 65"
                  strokeDashoffset="0"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#C5A059"
                  strokeWidth="4.5"
                  strokeDasharray="25 75"
                  strokeDashoffset="-35"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#1E4D2B"
                  strokeWidth="4.5"
                  strokeDasharray="25 75"
                  strokeDashoffset="-60"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="4.5"
                  strokeDasharray="15 85"
                  strokeDashoffset="-85"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-lg font-extrabold text-neutral-900 font-serif leading-none">
                  {summary.totalProducts}
                </span>
                <span className="text-[10px] font-bold text-neutral-500 uppercase">Products</span>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="space-y-2 text-xs">
            {charts.categoryDistribution.map((cat, idx) => {
              const colors = ['bg-brand-600', 'bg-gold-500', 'bg-brand-900', 'bg-neutral-400'];
              return (
                <div key={idx} className="flex items-center justify-between text-neutral-700">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${colors[idx % colors.length]}`} />
                    <span>{cat.name}</span>
                  </div>
                  <span className="font-bold text-neutral-900">{cat.percentage}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Weekly Leads & Recent Activity Rows */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Inquiries Bar Chart */}
        <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm space-y-4">
          <div>
            <h4 className="text-sm font-bold text-neutral-900">Weekly Inbound Momentum</h4>
            <p className="text-xs text-neutral-500">Inquiries across dealer and patient forms</p>
          </div>

          <div className="h-44 flex items-end justify-between gap-3 pt-4 px-2">
            {charts.enquiriesTrend.map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[10px] font-bold text-neutral-600">{item.inquiries}</span>
                <div
                  style={{ height: `${(item.inquiries / 55) * 100}%` }}
                  className="w-full max-w-[42px] rounded-t-xl bg-gradient-to-t from-brand-700 to-emerald-500 hover:from-gold-600 hover:to-gold-400 transition-all cursor-pointer shadow-sm"
                />
                <span className="text-[10px] text-neutral-500 font-medium">{item.week}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Activity Stream */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-neutral-900">Recent System Audit Log</h4>
              <p className="text-xs text-neutral-500">Immutable local activity record</p>
            </div>
            <button
              onClick={() => onNavigateTab('settings')}
              className="text-xs font-bold text-brand-700 hover:text-brand-900"
            >
              View Full Logs →
            </button>
          </div>

          <div className="space-y-3">
            {recentActivities.map((act) => (
              <div
                key={act.id}
                className="p-3 rounded-2xl bg-neutral-50 hover:bg-neutral-100/80 transition-colors border border-neutral-100 flex items-start justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-brand-100 text-brand-800 shrink-0 mt-0.5">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-neutral-900">{act.action}</span>
                      <span className="px-2 py-0.5 rounded-full bg-neutral-200 text-neutral-700 text-[10px] font-semibold">
                        {act.module}
                      </span>
                    </div>
                    <div className="text-neutral-600 mt-0.5">{act.details}</div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-[10px] text-neutral-400">
                    {new Date(act.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="text-[10px] font-medium text-neutral-500">{act.userEmail.split('@')[0]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
