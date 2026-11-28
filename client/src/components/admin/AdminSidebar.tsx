'use client';

import React from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Package,
  Layers,
  Warehouse,
  Users2,
  Inbox,
  Briefcase,
  FileText,
  Image,
  FolderOpen,
  Settings,
  Database,
  ShieldCheck,
  LogOut,
  ChevronRight,
  Sparkles,
  Building2,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';

export type AdminTab =
  | 'products'
  | 'enquiries'
  | 'inventory'
  | 'settings'
  | 'overview';

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  userEmail?: string;
  userRole?: string;
  onLogout: () => void;
  counts?: {
    lowStock?: number;
    pendingDealers?: number;
    newEnquiries?: number;
    newApplications?: number;
  };
}

export function AdminSidebar({
  activeTab,
  setActiveTab,
  userEmail = 'admin@aarvpharmaceutical.com',
  userRole = 'STORE OWNER',
  onLogout,
  counts = {},
}: AdminSidebarProps) {
  const navItems: Array<{
    id: AdminTab;
    label: string;
    icon: React.ElementType;
    badge?: number;
    badgeColor?: string;
  }> = [
    { id: 'products', label: 'Product Manager', icon: Package },
    {
      id: 'enquiries',
      label: 'Customer Inquiries & Consults',
      icon: Inbox,
      badge: counts.newEnquiries,
      badgeColor: 'bg-emerald-500 text-white',
    },
    {
      id: 'inventory',
      label: 'Stock & Inventory',
      icon: Warehouse,
      badge: counts.lowStock,
      badgeColor: 'bg-rose-500 text-white',
    },
    { id: 'settings', label: 'Store Contact Info', icon: Settings },
    { id: 'overview', label: 'Sales & Store Summary', icon: LayoutDashboard },
  ];

  return (
    <aside className="w-full lg:w-72 bg-brand-950 text-white flex flex-col justify-between rounded-3xl border border-brand-900 shadow-2xl p-5 shrink-0">
      {/* Brand & System Badge */}
      <div className="space-y-6">
        <div className="px-2 space-y-2">
          <BrandLogo size="sm" variant="light" showSubtitle={false} />
          <div className="text-[10px] uppercase font-bold tracking-widest text-emerald-300 flex items-center gap-1.5 pl-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Store Admin Portal</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-800 to-brand-900 text-gold-300 shadow-sm border border-brand-700/50'
                    : 'text-neutral-400 hover:text-white hover:bg-brand-900/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-gold-400' : 'text-neutral-400 group-hover:text-emerald-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        item.badgeColor || 'bg-brand-700 text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-gold-400" />}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Info & Quick Action Footer */}
      <div className="pt-6 border-t border-brand-900 space-y-4">
        <div className="bg-brand-900/60 rounded-2xl p-3 border border-brand-800/80">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-800 flex items-center justify-center text-xs font-bold text-gold-400 border border-brand-700">
              {userEmail.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-white truncate">{userEmail}</div>
              <div className="text-[10px] text-emerald-400 font-semibold uppercase flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>{userRole}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="flex-1 text-center text-[11px] py-2 px-3 rounded-xl bg-brand-900/40 hover:bg-brand-900 text-neutral-300 font-medium transition-colors border border-brand-800/50"
          >
            Visit Website ↗
          </Link>
          <button
            onClick={onLogout}
            title="Log out of console"
            className="p-2 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-900/40 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
