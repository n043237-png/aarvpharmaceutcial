'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Layers, ShieldCheck, CheckCircle2, Stethoscope } from 'lucide-react';
import { CLIENT_CATEGORIES, CLIENT_PRODUCTS } from '@/lib/mockClientData';
import { ProductCard } from '@/components/shop/ProductCard';
import { Button } from '@/components/ui/Button';

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = params;
  const category = CLIENT_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const products = CLIENT_PRODUCTS.filter((p) => p.categorySlug === category.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      <div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Remedies</span>
        </Link>
      </div>

      {/* Hero Banner */}
      <div className="bg-brand-950 text-white rounded-4xl p-8 sm:p-14 relative overflow-hidden shadow-card">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-800 text-gold-300 text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-gold-400" />
            <span>Therapeutic Classification</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-black text-white leading-tight">
            {category.name}
          </h1>

          <p className="text-sm sm:text-base text-brand-100 leading-relaxed font-medium">
            {category.description}
          </p>

          <div className="pt-2 flex items-center gap-6 text-xs text-brand-200">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              100% Classical Shastriya Extract
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Heavy Metal Cleared
            </span>
          </div>
        </div>
      </div>

      {/* Product List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <h2 className="font-serif text-2xl font-bold text-brand-950">
            Formulations in this Category
          </h2>
          <span className="text-xs font-bold text-gray-500">
            {products.length} Formulations Available
          </span>
        </div>

        {products.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl text-center space-y-3">
            <h3 className="font-serif text-lg font-bold text-gray-800">
              Formulations currently in seasonal preparation.
            </h3>
            <p className="text-xs text-gray-500">
              Inquire with our pharmacy desk for custom compounding.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      {/* Consult Banner */}
      <div className="bg-white rounded-3xl p-8 border border-herbal-border flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-100 text-brand-800 flex items-center justify-center shrink-0">
            <Stethoscope className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-brand-950">
              Need personalized guidance for {category.name}?
            </h3>
            <p className="text-xs text-gray-600 mt-0.5">
              Speak with our senior Ayurvedic Vaidya for personalized dosage and dietary advice.
            </p>
          </div>
        </div>

        <Link href="/contact" className="shrink-0 w-full md:w-auto">
          <Button variant="gold" size="lg" className="w-full md:w-auto">
            Contact Us For Guidance
          </Button>
        </Link>
      </div>
    </div>
  );
}
