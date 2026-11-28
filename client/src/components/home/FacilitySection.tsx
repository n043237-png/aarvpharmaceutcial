'use client';

import React from 'react';
import Link from 'next/link';
import { Award, ShieldCheck, CheckCircle2, Factory, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const FacilitySection: React.FC = () => {
  return (
    <section className="py-20 bg-brand-950 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-800 text-gold-300 text-xs font-bold uppercase tracking-wider">
              <Factory className="w-3.5 h-3.5 text-gold-400" />
              <span>Pharmaceutical Infrastructure</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-black text-white leading-tight">
              State-of-the-Art AYUSH Certified Manufacturing Complex
            </h2>

            <p className="text-sm sm:text-base text-brand-200 leading-relaxed">
              Situated in the foothills of Himachal Pradesh, our manufacturing plant features Class-10,000 cleanrooms with HEPA air filtration, continuous microbiological assaying, and hermetically sealed copper boiling suites.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-brand-200 pt-2">
              <div className="flex items-start gap-2.5 bg-brand-900/60 p-3.5 rounded-2xl border border-brand-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold">Class 10,000 Cleanrooms</strong>
                  <span>Zero environmental particulate contamination during bottling.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-brand-900/60 p-3.5 rounded-2xl border border-brand-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold">Heavy Copper Cauldrons</strong>
                  <span>Maintains uniform thermal gradients for 72-hour Kshirapaka.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-brand-900/60 p-3.5 rounded-2xl border border-brand-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold">Nitrogen-Flush Bottling</strong>
                  <span>Prevents lipid auto-oxidation and preserves volatile aromatics.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-brand-900/60 p-3.5 rounded-2xl border border-brand-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold">Zero Effluent Discharge</strong>
                  <span>Eco-conscious green plant with 100% botanical compost recycling.</span>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <Link href="/about">
                <Button variant="gold" size="lg">
                  <span>Explore Plant Specifications & Tour</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="bg-brand-900/80 rounded-3xl p-6 border border-brand-800 space-y-3">
              <span className="text-3xl font-serif font-black text-gold-400">45,000</span>
              <span className="text-xs uppercase font-bold text-brand-300 block">Sq. Ft. Complex</span>
              <p className="text-xs text-brand-200">Dedicated to Ayurvedic extraction, testing, and packaging.</p>
            </div>

            <div className="bg-brand-900/80 rounded-3xl p-6 border border-brand-800 space-y-3">
              <span className="text-3xl font-serif font-black text-gold-400">12,000</span>
              <span className="text-xs uppercase font-bold text-brand-300 block">Liters Monthly Capacity</span>
              <p className="text-xs text-brand-200">Standardized Kshirapaka medicated oil output.</p>
            </div>

            <div className="bg-brand-900/80 rounded-3xl p-6 border border-brand-800 space-y-3">
              <span className="text-3xl font-serif font-black text-gold-400">100%</span>
              <span className="text-xs uppercase font-bold text-brand-300 block">Batch Traceability</span>
              <p className="text-xs text-brand-200">From Himalayan harvest coordinates to patient box.</p>
            </div>

            <div className="bg-brand-900/80 rounded-3xl p-6 border border-brand-800 space-y-3">
              <span className="text-3xl font-serif font-black text-gold-400">Schedule T</span>
              <span className="text-xs uppercase font-bold text-brand-300 block">GMP Compliant</span>
              <p className="text-xs text-brand-200">Certified by State Ayurvedic Licensing Authority.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
