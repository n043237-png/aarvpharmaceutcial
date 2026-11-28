'use client';

import React from 'react';
import { TESTIMONIALS } from '@/lib/companyData';
import { Star, ShieldCheck, HeartHandshake } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-herbal-cream/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-100 text-gold-950 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5 text-gold-700" />
            <span>Documented Patient Recovery</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
            Real Stories of Chronic Relief
          </h2>
          <p className="text-sm text-gray-600">
            Hear from patients who avoided invasive procedures and reclaimed their vitality with AARV classical remedies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl p-6 border border-herbal-border/80 shadow-subtle flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <div className="text-[11px] font-bold text-brand-800 bg-brand-50 px-2.5 py-1 rounded-lg border border-brand-200/60 inline-block">
                  Condition: {t.condition}
                </div>

                <p className="text-xs text-gray-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-brand-950">{t.name}</h4>
                  <span className="text-[10px] text-gray-400">{t.location}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Patient • {t.productUsed}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
