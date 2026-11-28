'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { CLIENT_PRODUCTS } from '@/lib/mockClientData';
import { ProductCard } from '@/components/shop/ProductCard';

export const BestSellers: React.FC = () => {
  const bestSellers = CLIENT_PRODUCTS.filter((p) => p.isBestSeller);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-100 text-gold-950 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold-700" />
              <span>Patient Favorites</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
              Most Prescribed Formulations
            </h2>
            <p className="text-sm text-gray-600 max-w-xl">
              High-potency classical oils, therapeutic powders, and herbal kwaths trusted by thousands across India.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-800 hover:text-brand-950 transition-colors group"
          >
            <span>View All 8 Formulations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
