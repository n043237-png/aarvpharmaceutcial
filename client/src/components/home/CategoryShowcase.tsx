'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';
import { CLIENT_CATEGORIES } from '@/lib/mockClientData';

export const CategoryShowcase: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5 text-brand-700" />
              <span>Target Formulations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
              Explore by Therapeutic Category
            </h2>
            <p className="text-sm text-gray-600 max-w-xl">
              From specialized transdermal pain tailas to systemic renal detox churnas and rasayana vitality tonics.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-800 hover:text-brand-950 transition-colors group"
          >
            <span>View All Remedies</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLIENT_CATEGORIES.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group bg-gradient-to-b from-herbal-cream/60 to-white rounded-3xl p-7 border border-herbal-border/80 shadow-subtle hover:shadow-floating hover:border-brand-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-900 text-gold-400 font-serif font-black text-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  0{i + 1}
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-950 group-hover:text-brand-800 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  {cat.description}
                </p>
              </div>

              <div className="pt-6 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-brand-800 group-hover:text-brand-950">
                <span>{cat.productCount || 2} Active Formulations</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
