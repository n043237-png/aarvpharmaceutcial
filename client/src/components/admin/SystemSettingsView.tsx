'use client';

import React, { useState, useEffect } from 'react';
import {
  Settings,
  Save,
  CheckCircle2,
  Building,
  Phone,
  Mail,
  ShieldCheck,
  Users,
  HardDrive,
  Lock,
} from 'lucide-react';
import { useAuthStore } from '@/lib/store';

interface SystemSettingsViewProps {
  onNotify?: (msg: string, type?: 'success' | 'error') => void;
}

export function SystemSettingsView({ onNotify }: SystemSettingsViewProps = {}) {
  const { token } = useAuthStore();
  const [settings, setSettings] = useState({
    companyName: 'AARV Pharmaceutical',
    tagline: 'Pure Himalayan Herbal Formulations & Classical Rasashastra Medicines',
    ayushLicenseNo: 'HP-AYU-MFG-084',
    gmpCertNo: 'WHO-GMP/SOLAN/2024/991',
    plantLocation: 'Plot 18-20, Phase-II Industrial Area, Solan - 173229, Himachal Pradesh, India',
    supportEmail: 'care@aarvpharmaceutical.com',
    helplinePhone: '+91 98765 43210',
    whatsappNumber: '+91 98765 43210',
    lowStockThreshold: '15',
    freeShippingThreshold: '999',
    maintenanceMode: false,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    // Load from local storage or backend
    if (typeof window !== 'undefined') {
      const cached = localStorage.getItem('aarv_store_settings');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          setSettings((prev) => ({ ...prev, ...parsed }));
        } catch {}
      }
    }

    async function fetchRemote() {
      try {
        const res = await fetch('http://localhost:5000/api/v1/admin/settings');
        const data = await res.json();
        if (data.success && data.data) {
          setSettings((prev) => ({
            ...prev,
            ...data.data,
            maintenanceMode: data.data.maintenanceMode === 'true' || data.data.maintenanceMode === true,
          }));
        }
      } catch {}
    }
    fetchRemote();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // 1. Always persist to localStorage for instant offline reliability
      if (typeof window !== 'undefined') {
        localStorage.setItem('aarv_store_settings', JSON.stringify(settings));
      }

      // 2. Sync to local backend if available
      try {
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;
        await fetch('http://localhost:5000/api/v1/admin/settings', {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            ...settings,
            maintenanceMode: String(settings.maintenanceMode),
          }),
        });
      } catch {}

      setSavedSuccess(true);
      if (onNotify) {
        onNotify('Store information saved successfully!', 'success');
      }
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err) {
      if (onNotify) onNotify('Failed to save store information', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-sm flex items-center justify-between">
        <div>
          <h3 className="font-bold text-neutral-900 text-sm">System & Facility Configuration</h3>
          <p className="text-xs text-neutral-500">
            Manufacturing credentials, contact endpoints, and operational thresholds
          </p>
        </div>
        {savedSuccess && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 animate-fadeIn">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Settings Saved</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        {/* Company & Licensing */}
        <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm space-y-4">
          <h4 className="font-bold text-neutral-900 text-sm flex items-center gap-2">
            <Building className="w-4 h-4 text-brand-700" />
            <span>Ayurvedic Enterprise & Plant Profile</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-neutral-700 mb-1">Company Legal Name</label>
              <input
                type="text"
                value={settings.companyName}
                onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div>
              <label className="block font-bold text-neutral-700 mb-1">Tagline / Mission</label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-neutral-700 mb-1">
                State AYUSH Manufacturing License No.
              </label>
              <input
                type="text"
                value={settings.ayushLicenseNo}
                onChange={(e) => setSettings({ ...settings, ayushLicenseNo: e.target.value })}
                className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div>
              <label className="block font-bold text-neutral-700 mb-1">WHO-GMP Certification No.</label>
              <input
                type="text"
                value={settings.gmpCertNo}
                onChange={(e) => setSettings({ ...settings, gmpCertNo: e.target.value })}
                className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-neutral-700 mb-1">
              Solan Formulation Facility Address
            </label>
            <input
              type="text"
              value={settings.plantLocation}
              onChange={(e) => setSettings({ ...settings, plantLocation: e.target.value })}
              className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>
        </div>

        {/* Helplines & Support */}
        <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm space-y-4">
          <h4 className="font-bold text-neutral-900 text-sm flex items-center gap-2">
            <Phone className="w-4 h-4 text-brand-700" />
            <span>Support & Medical Helpline Telemetry</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-neutral-700 mb-1">Care Support Email</label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div>
              <label className="block font-bold text-neutral-700 mb-1">Helpline Phone</label>
              <input
                type="text"
                value={settings.helplinePhone}
                onChange={(e) => setSettings({ ...settings, helplinePhone: e.target.value })}
                className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div>
              <label className="block font-bold text-neutral-700 mb-1">WhatsApp Consult Number</label>
              <input
                type="text"
                value={settings.whatsappNumber}
                onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
          </div>
        </div>

        {/* Operational Parameters */}
        <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm space-y-4">
          <h4 className="font-bold text-neutral-900 text-sm flex items-center gap-2">
            <Settings className="w-4 h-4 text-brand-700" />
            <span>Operational Thresholds & Maintenance</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-neutral-700 mb-1">
                Warehouse Low Stock Warning Level (units)
              </label>
              <input
                type="number"
                value={settings.lowStockThreshold}
                onChange={(e) => setSettings({ ...settings, lowStockThreshold: e.target.value })}
                className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div>
              <label className="block font-bold text-neutral-700 mb-1">
                Free Shipping Cart Value (₹)
              </label>
              <input
                type="number"
                value={settings.freeShippingThreshold}
                onChange={(e) =>
                  setSettings({ ...settings, freeShippingThreshold: e.target.value })
                }
                className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) =>
                  setSettings({ ...settings, maintenanceMode: e.target.checked })
                }
                className="w-4 h-4 text-brand-700 rounded"
              />
              <div>
                <span className="font-bold text-neutral-900 block">
                  Activate Maintenance Mode (Storefront Offline)
                </span>
                <span className="text-neutral-500 text-[11px]">
                  When active, public visitors see a scheduled maintenance notice while the admin console remains fully accessible.
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Submit with Direct Visual Feedback */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
          {savedSuccess && (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-300 animate-fadeIn shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Settings Saved & Persisted Successfully!</span>
            </div>
          )}
          <button
            type="submit"
            disabled={isSaving}
            className={`px-7 py-3 rounded-xl font-bold flex items-center gap-2 shadow-md transition-all text-xs cursor-pointer ${
              savedSuccess
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white ring-2 ring-emerald-400'
                : 'bg-brand-700 hover:bg-brand-800 text-white'
            }`}
          >
            {savedSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                <span>Store Information Saved!</span>
              </>
            ) : isSaving ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Saving Store Information...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-gold-300" />
                <span>Save Store Information</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
