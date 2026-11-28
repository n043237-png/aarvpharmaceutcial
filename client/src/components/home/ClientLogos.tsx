'use client';

import React from 'react';
import { CLIENT_LOGOS } from '@/lib/companyData';
import { Building2 } from 'lucide-react';

export const ClientLogos: React.FC = () => {
  return (
    <section className="py-14 bg-herbal-cream/40 border-y border-herbal-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-1 mb-8">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
            Trusted by Reputed Institutions & Ayurvedic Hospitals
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.name}
              className="bg-white rounded-2xl p-4 border border-gray-200/80 text-center shadow-xs hover:border-brand-300 transition-colors flex flex-col items-center justify-center space-y-1 min-h-[85px]"
            >
              <Building2 className="w-5 h-5 text-brand-700" />
              <span className="text-xs font-bold text-brand-950 line-clamp-1">{client.name}</span>
              <span className="text-[10px] text-gray-400">{client.type}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
