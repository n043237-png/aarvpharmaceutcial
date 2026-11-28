'use client';

import React from 'react';
import { ShieldCheck, Award, Microscope, FlaskConical, HeartPulse } from 'lucide-react';

const REASONS = [
  {
    icon: FlaskConical,
    title: '72-Hour Kshirapaka Decoction',
    desc: 'Unlike simple alcohol tinctures or mixed oils, our signature oils are boiled continuously over 3 days with fresh cow milk and herbal decoctions for optimal lipid alkaloid bonding.',
  },
  {
    icon: Microscope,
    title: 'Standardized Bioactive Markers',
    desc: 'HPLC validated phytoconstituents ensure that every batch of Ashwagandha contains minimum 5% withanolides and every batch of Lauric delivers standardized flavonoids.',
  },
  {
    icon: ShieldCheck,
    title: 'NABL Certified Heavy Metal Free',
    desc: 'ICP-MS atomic mass spectrometry audits verify non-detectable levels of Lead, Mercury, Arsenic, and Cadmium for safe long-term human consumption.',
  },
  {
    icon: Award,
    title: 'WHO-GMP & Schedule T Plant',
    desc: 'Formulated in state-of-the-art sterile cleanrooms with HEPA air filtration, hermetic nitrogen bottling, and automated precision packaging.',
  },
  {
    icon: HeartPulse,
    title: 'Integrated Vaidya Tele-Care',
    desc: 'We do not sell and forget. Every patient receives complimentary tele-consultation with qualified Ayurvedic doctors to monitor real physiological recovery.',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-herbal-cream/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-100 text-gold-950 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-gold-700" />
            <span>The AARV Clinical Difference</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
            Why Healthcare Practitioners Trust AARV
          </h2>
          <p className="text-sm text-gray-600">
            We bridge ancient Ayurvedic intuition with the strictest standards of pharmaceutical analytical chemistry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={r.title}
                className="bg-white rounded-3xl p-7 border border-herbal-border/80 shadow-subtle hover:shadow-floating hover:border-brand-400 transition-all duration-300 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-800 flex items-center justify-center shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-brand-950">
                    {r.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {r.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 text-[10px] font-extrabold uppercase tracking-widest text-gold-700">
                  Standard Pillar 0{i + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
