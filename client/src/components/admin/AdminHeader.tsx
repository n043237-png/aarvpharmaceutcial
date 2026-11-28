'use client';

import React, { useState } from 'react';
import {
  Search,
  Bell,
  HardDrive,
  Database,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';

interface AdminHeaderProps {
  onQuickBackup?: () => void;
  backupLoading?: boolean;
  lowStockCount?: number;
  newEnquiriesCount?: number;
  onSearch?: (query: string) => void;
}

export function AdminHeader({
  onQuickBackup,
  backupLoading = false,
  lowStockCount = 2,
  newEnquiriesCount = 3,
  onSearch,
}: AdminHeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchVal(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border border-neutral-200/80 rounded-3xl p-4 sm:p-5 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 relative z-20">
      {/* Title & Store Link */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-brand-900 text-gold-400 flex items-center justify-center font-serif font-black text-lg shadow-sm">
          A
        </div>
        <div>
          <h1 className="font-serif font-black text-brand-950 text-base leading-tight">
            AARV Ayurveda • Product & Store Hub
          </h1>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-neutral-500 font-medium">Non-Technical Store Owner Portal</span>
            <span className="text-neutral-300">•</span>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-brand-700 hover:text-brand-900 font-bold flex items-center gap-1 hover:underline"
            >
              <span>View Live Storefront</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 justify-between md:justify-end">
        {/* Offline & Database Status Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-emerald-800">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <HardDrive className="w-3.5 h-3.5 text-emerald-700" />
          <span>Local Storage: Offline Active</span>
        </div>

        {/* Quick Database Backup Trigger */}
        <button
          onClick={onQuickBackup}
          disabled={backupLoading}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-brand-900 hover:bg-brand-950 text-gold-300 border border-brand-800 text-xs font-bold shadow-sm transition-all disabled:opacity-50"
        >
          <Database className={`w-3.5 h-3.5 ${backupLoading ? 'animate-spin' : 'text-gold-400'}`} />
          <span className="hidden sm:inline">
            {backupLoading ? 'Creating Snapshot...' : 'Backup DB'}
          </span>
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {(lowStockCount > 0 || newEnquiriesCount > 0) && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-neutral-200 p-4 space-y-3 z-50 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                <span className="font-bold text-neutral-900">System Notifications</span>
                <span className="text-[10px] text-neutral-500">Live Solan Telemetry</span>
              </div>

              <div className="space-y-2.5">
                {lowStockCount > 0 && (
                  <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-rose-900">Low Stock Notice</div>
                      <div className="text-[11px] text-rose-700">
                        {lowStockCount} formulations are below safe buffer threshold.
                      </div>
                    </div>
                  </div>
                )}

                {newEnquiriesCount > 0 && (
                  <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-blue-900">New Inbound Leads</div>
                      <div className="text-[11px] text-blue-700">
                        {newEnquiriesCount} B2B & patient inquiries awaiting review.
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-100 text-neutral-600 text-[11px]">
                  All uploads and database snapshots are retained strictly on localhost in <code className="bg-neutral-200 px-1 py-0.5 rounded text-[10px]">server/uploads</code>.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
