'use client';

import React from 'react';
import { ShieldCheck, Microscope, Leaf, FlaskConical, Award } from 'lucide-react';

const PILLARS = [
  {
    icon: Leaf,
    title: 'Single-Origin Wild Harvest',
    desc: 'Botanicals harvested at their seasonal peak from certified Ayurvedic biodiversity zones in the Himalayas and Western Ghats.',
  },
  {
    icon: FlaskConical,
    title: 'Traditional Murchhana Processing',
    desc: 'Classical Kshirapaka lipid decoction where active alkaloids permeate cold-pressed sesame matrix over 72 continuous hours.',
  },
  {
    icon: Microscope,
    title: 'Bioactive Standardized Assays',
    desc: 'HPLC verified active compounds ensuring uniform therapeutic efficacy in every single batch of powder and oil.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Heavy Metal Guarantee',
    desc: 'Every batch undergoes rigorous ICP-MS testing in NABL accredited labs ensuring non-detectable Lead, Arsenic, and Cadmium.',
  },
];

export const AyurvedicScience: React.FC = () => {
  return (
    <section className="py-24 bg-brand-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-800 text-gold-300 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-gold-400" />
            <span>The AARV Standard of Purity</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-black text-white">
            Ayurveda Grounded in Rigorous Science
          </h2>
          <p className="text-sm sm:text-base text-brand-200">
            We reject synthetic adulterants and shortcut extracts. Discover why AARV Pharmaceutical formulations achieve unmatched clinical outcomes for chronic ailments.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="bg-brand-900/60 rounded-3xl p-6 border border-brand-800 hover:border-gold-500/40 transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-800 text-gold-400 flex items-center justify-center font-bold shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs uppercase font-extrabold tracking-widest text-gold-500">
                    Phase 0{idx + 1}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs text-brand-200 leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-800/80 text-[11px] font-semibold text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>NABL Lab Verified</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
