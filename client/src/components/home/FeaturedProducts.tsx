'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CLIENT_PRODUCTS } from '@/lib/mockClientData';
import { useProductStore } from '@/lib/store';
import { ProductCard } from '@/components/shop/ProductCard';

export const FeaturedProducts: React.FC = () => {
  const storeProducts = useProductStore((state) => state.products);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const displayProducts = mounted && storeProducts.length > 0 ? storeProducts : CLIENT_PRODUCTS;

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-white via-herbal-cream/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header matching official aarvpharmaceutical.com */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-100 text-gold-950 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-gold-700" />
            <span>Handmade Ayurvedic Formulations</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-black text-brand-950 tracking-tight uppercase">
            PRODUCTS
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium">
            Aarv Aayurveda is not just an ordinary company which makes products
          </p>
        </div>

        {/* Product Cards Grid: Top products displayed first */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Catalog CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold px-8 py-4 rounded-full bg-brand-900 text-white hover:bg-brand-950 transition-all shadow-md hover:scale-105"
          >
            <span>Explore Complete Formulations Catalog</span>
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </Link>
        </div>
      </div>
    </section>
  );
};
