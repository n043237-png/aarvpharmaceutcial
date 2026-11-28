'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  XCircle,
  ExternalLink,
  X,
  UploadCloud,
} from 'lucide-react';

interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaLink: string;
  bannerType: 'HOMEPAGE_HERO' | 'PROMO_STRIP' | 'POPUP';
  displayOrder: number;
  isActive: boolean;
}

export function BannerManagement() {
  const [banners, setBanners] = useState<BannerItem[]>([
    {
      id: 'ban-01',
      title: 'Pure Himalayan Herbal Formulations',
      subtitle: 'GMP-certified Ayurvedic medicines crafted from high-altitude botanicals',
      imageUrl: '/images/hero-ayurveda.jpg',
      ctaLink: '/shop',
      bannerType: 'HOMEPAGE_HERO',
      displayOrder: 1,
      isActive: true,
    },
    {
      id: 'ban-02',
      title: 'Paralytic-Go Oil Special Clinic Pack',
      subtitle: 'Standardized for neuromuscular mobility and stroke recovery support',
      imageUrl: '/images/banner-paralytic.jpg',
      ctaLink: '/product/paralytic-go-oil',
      bannerType: 'HOMEPAGE_HERO',
      displayOrder: 2,
      isActive: true,
    },
    {
      id: 'ban-03',
      title: 'Ayush Kwath Kadha Immunity Drive',
      subtitle: 'Ministry of AYUSH certified classical antiviral formulation',
      imageUrl: '/images/banner-kadha.jpg',
      ctaLink: '/product/ayush-kwath-kadha',
      bannerType: 'PROMO_STRIP',
      displayOrder: 1,
      isActive: true,
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<BannerItem | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    imageUrl: '/images/hero-ayurveda.jpg',
    ctaLink: '/shop',
    bannerType: 'HOMEPAGE_HERO' as 'HOMEPAGE_HERO' | 'PROMO_STRIP' | 'POPUP',
    displayOrder: 1,
    isActive: true,
  });

  const handleOpenAdd = () => {
    setEditingBanner(null);
    setFormData({
      title: '',
      subtitle: '',
      imageUrl: '/images/hero-ayurveda.jpg',
      ctaLink: '/shop',
      bannerType: 'HOMEPAGE_HERO',
      displayOrder: banners.length + 1,
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (b: BannerItem) => {
    setEditingBanner(b);
    setFormData({
      title: b.title,
      subtitle: b.subtitle,
      imageUrl: b.imageUrl,
      ctaLink: b.ctaLink,
      bannerType: b.bannerType,
      displayOrder: b.displayOrder,
      isActive: b.isActive,
    });
    setIsModalOpen(true);
  };

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBanner) {
      setBanners((prev) =>
        prev.map((b) => (b.id === editingBanner.id ? { ...b, ...formData } : b))
      );
    } else {
      const newBanner: BannerItem = {
        id: `ban-${Date.now()}`,
        ...formData,
      };
      setBanners([...banners, newBanner]);
    }
    setIsModalOpen(false);
  };

  const handleToggleActive = (id: string) => {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b))
    );
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this banner from local display?')) {
      setBanners((prev) => prev.filter((b) => b.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-sm flex items-center justify-between">
        <div>
          <h3 className="font-bold text-neutral-900 text-sm">Active Banners & Sliders</h3>
          <p className="text-xs text-neutral-500">
            Control homepage hero slides and promotional announcements
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
        >
          <Plus className="w-3.5 h-3.5 text-gold-300" />
          <span>Add Banner</span>
        </button>
      </div>

      {/* Banner Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {banners.map((b) => (
          <div
            key={b.id}
            className="bg-white rounded-3xl border border-neutral-200/80 shadow-sm overflow-hidden flex flex-col justify-between group"
          >
            {/* Visual Preview */}
            <div className="h-44 bg-neutral-900 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/60 to-transparent z-10" />
              <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-black/60 text-gold-400 font-bold text-[10px] backdrop-blur-md border border-white/10">
                  {b.bannerType.replace('_', ' ')}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-white font-mono text-[10px] backdrop-blur-md">
                  Order: #{b.displayOrder}
                </span>
              </div>
              <button
                onClick={() => handleToggleActive(b.id)}
                className={`absolute top-3 right-3 z-20 px-2.5 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-md border transition-all ${
                  b.isActive
                    ? 'bg-emerald-500/80 text-white border-emerald-400'
                    : 'bg-neutral-800/80 text-neutral-400 border-neutral-700'
                }`}
              >
                {b.isActive ? 'Active' : 'Hidden'}
              </button>

              <div className="absolute bottom-3 left-3 right-3 z-20 text-white">
                <h4 className="font-bold text-sm text-gold-200 line-clamp-1">{b.title}</h4>
                <p className="text-[11px] text-neutral-300 line-clamp-1">{b.subtitle}</p>
              </div>
            </div>

            {/* Footer & Actions */}
            <div className="p-4 bg-neutral-50/80 border-t border-neutral-100 flex items-center justify-between text-xs">
              <div className="text-[11px] text-neutral-500 font-mono truncate max-w-[160px]">
                Link: {b.ctaLink}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(b)}
                  className="p-1.5 rounded-lg hover:bg-neutral-200 text-neutral-700"
                  title="Edit Banner"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(b.id)}
                  className="p-1.5 rounded-lg hover:bg-rose-100 text-rose-600"
                  title="Delete Banner"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-neutral-200 space-y-4 animate-scaleUp text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 className="font-bold text-neutral-900 text-base">
                {editingBanner ? 'Edit Banner' : 'Create Banner'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-neutral-100 text-neutral-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveBanner} className="space-y-3.5">
              <div>
                <label className="block font-bold text-neutral-700 mb-1">Banner Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Classical Ayurvedic Neuromuscular Range"
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">Subtitle / Tagline</label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="e.g. Standardized Rasashastra Formulations from Solan"
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Banner Type</label>
                  <select
                    value={formData.bannerType}
                    onChange={(e) =>
                      setFormData({ ...formData, bannerType: e.target.value as any })
                    }
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  >
                    <option value="HOMEPAGE_HERO">Homepage Hero</option>
                    <option value="PROMO_STRIP">Promo Strip</option>
                    <option value="POPUP">Popup Modal</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Display Order</label>
                  <input
                    type="number"
                    value={formData.displayOrder}
                    onChange={(e) =>
                      setFormData({ ...formData, displayOrder: Number(e.target.value) })
                    }
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">Target Click URL</label>
                <input
                  type="text"
                  value={formData.ctaLink}
                  onChange={(e) => setFormData({ ...formData, ctaLink: e.target.value })}
                  placeholder="e.g. /product/paralytic-go-oil or /shop"
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">Local Image Path</label>
                <input
                  type="text"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div className="pt-3 border-t border-neutral-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-700 text-white font-bold"
                >
                  Save Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
