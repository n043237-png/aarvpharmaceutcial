'use client';

import React from 'react';
import { COMPANY_STATS } from '@/lib/companyData';

export const StatsCounter: React.FC = () => {
  return (
    <section className="py-16 bg-brand-950 text-white border-y border-brand-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-brand-900/80">
          {COMPANY_STATS.map((stat, i) => (
            <div key={stat.label} className={`space-y-1.5 ${i > 0 ? 'pt-6 lg:pt-0 lg:pl-6' : ''}`}>
              <div className="font-serif text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-200">
                {stat.value}
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-white">
                {stat.label}
              </h4>
              <p className="text-[11px] text-brand-300">
                {stat.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
