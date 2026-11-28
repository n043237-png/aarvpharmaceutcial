'use client';

import React, { useState } from 'react';
import { GALLERY_ITEMS } from '@/lib/companyData';
import { Camera, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Manufacturing', 'R&D Labs', 'Botanical Harvest', 'Quality Testing'];

  const filtered = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((g) => g.category === selectedCategory);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5 text-brand-700" />
              <span>Visual Transparency</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
              Plant Infrastructure & Botanical Gallery
            </h2>
            <p className="text-sm text-gray-600 max-w-xl">
              Take an authentic look inside our copper extraction suites, analytical testing labs, and high-altitude harvest operations.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === c
                    ? 'bg-brand-900 text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group bg-herbal-cream/60 rounded-3xl overflow-hidden border border-herbal-border/80 shadow-subtle hover:shadow-floating transition-all flex flex-col justify-between"
            >
              <div className="aspect-16/10 bg-gradient-to-tr from-brand-950 via-brand-900 to-brand-800 p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <span className="font-serif text-2xl font-black text-gold-300">AARV</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-200 mt-1">
                  {item.category}
                </span>
                <span className="absolute bottom-3 right-3 text-[10px] font-mono text-emerald-400 bg-brand-900/80 px-2 py-0.5 rounded-md">
                  Certified Facility
                </span>
              </div>

              <div className="p-6 space-y-2">
                <span className="text-[10px] uppercase font-bold text-gold-700 tracking-wider">
                  {item.category}
                </span>
                <h3 className="font-serif text-base font-bold text-brand-950">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
