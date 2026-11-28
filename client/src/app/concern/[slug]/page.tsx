'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Sparkles, ArrowLeft, ShieldCheck, CheckCircle2, Stethoscope } from 'lucide-react';
import { CLIENT_CONCERNS, CLIENT_PRODUCTS } from '@/lib/mockClientData';
import { ProductCard } from '@/components/shop/ProductCard';
import { Button } from '@/components/ui/Button';

interface ConcernPageProps {
  params: {
    slug: string;
  };
}

export default function ConcernPage({ params }: ConcernPageProps) {
  const { slug } = params;
  const concern = CLIENT_CONCERNS.find((c) => c.slug === slug);

  if (!concern) {
    notFound();
  }

  const matchingProducts = CLIENT_PRODUCTS.filter((p) =>
    p.concernSlugs?.includes(concern.slug)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Back button */}
      <div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Remedies</span>
        </Link>
      </div>

      {/* Hero Banner for Concern */}
      <div
        className="rounded-4xl p-8 sm:p-12 text-white relative overflow-hidden shadow-card"
        style={{ backgroundColor: concern.colorCode || '#1E583C' }}
      >
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-gold-300" />
            <span>Ayurvedic Clinical Protocol</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-black text-white leading-tight">
            {concern.name}
          </h1>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed font-medium">
            {concern.description}
          </p>

          <div className="pt-2 flex flex-wrap gap-2">
            <span className="text-xs uppercase font-bold text-white/70 block w-full">
              Common Key Symptoms Addressed:
            </span>
            {concern.symptoms.map((sym) => (
              <span
                key={sym}
                className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-white"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-gold-300" />
                {sym}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 border-b border-gray-200 pb-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-brand-950">
              Recommended Therapeutic Regimen
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Clinically formulated to balance the root Doshas responsible for {concern.name.toLowerCase()}.
            </p>
          </div>
          <span className="text-xs font-bold text-brand-800">
            {matchingProducts.length} Targeted Formulations
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchingProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {/* Bottom Vaidya Callout */}
      <div className="bg-white rounded-3xl p-8 border border-herbal-border flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-100 text-brand-800 flex items-center justify-center shrink-0">
            <Stethoscope className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-brand-950">
              Need personalized guidance for {concern.name.toLowerCase()}?
            </h3>
            <p className="text-xs text-gray-600 mt-0.5">
              Every body constitution is unique. Schedule a 10-minute diagnostic session with our Ayurvedic doctor.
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
