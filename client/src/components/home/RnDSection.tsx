'use client';

import React from 'react';
import Link from 'next/link';
import { Microscope, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const RnDSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
            <Microscope className="w-3.5 h-3.5 text-brand-700" />
            <span>Analytical Phytochemistry</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
            Research & Pharmacognosy Laboratory
          </h2>
          <p className="text-sm text-gray-600">
            Ancient Ayurvedic texts documented what herbs to use. Our analytical laboratory validates the exact molecular compounds and mechanisms responsible for clinical relief.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-herbal-cream/60 rounded-3xl p-8 border border-herbal-border space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-900 text-gold-400 font-serif font-black text-xl flex items-center justify-center">
              01
            </div>
            <h3 className="font-serif text-xl font-bold text-brand-950">
              HPLC Active Fingerprinting
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Every botanical lot undergoes High-Performance Liquid Chromatography (HPLC) to measure standardized marker percentages—such as Withanolides in Ashwagandha and Flavonoids in Punarnava.
            </p>
            <ul className="text-xs text-gray-700 space-y-1.5 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Retention time assay verification</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Zero adulteration detection</span>
              </li>
            </ul>
          </div>

          <div className="bg-herbal-cream/60 rounded-3xl p-8 border border-herbal-border space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-900 text-gold-400 font-serif font-black text-xl flex items-center justify-center">
              02
            </div>
            <h3 className="font-serif text-xl font-bold text-brand-950">
              ICP-MS Heavy Metal Spectrometry
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Inductively Coupled Plasma Mass Spectrometry (ICP-MS) tests ensure that Lead (Pb), Cadmium (Cd), Mercury (Hg), and Arsenic (As) are strictly below detection limits, ensuring safe therapeutic use.
            </p>
            <ul className="text-xs text-gray-700 space-y-1.5 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Sub-parts-per-million sensitivity</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>NABL Third-Party Audited</span>
              </li>
            </ul>
          </div>

          <div className="bg-herbal-cream/60 rounded-3xl p-8 border border-herbal-border space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-900 text-gold-400 font-serif font-black text-xl flex items-center justify-center">
              03
            </div>
            <h3 className="font-serif text-xl font-bold text-brand-950">
              Transdermal Permeation Studies
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              In-vitro Franz cell diffusion assays demonstrate that our Kshirapaka medicated oil allows active alkaloids to penetrate through the skin barrier to reach periarticular nerve endings.
            </p>
            <ul className="text-xs text-gray-700 space-y-1.5 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Enhanced lipid cellular transport</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Zero synthetic penetration enhancers</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
