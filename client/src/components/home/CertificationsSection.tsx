'use client';

import React from 'react';
import { CERTIFICATIONS } from '@/lib/companyData';
import { ShieldCheck, Award, CheckCircle2, Sparkles, Shield } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  return (
    <section className="py-20 bg-herbal-cream/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-100 text-gold-950 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-gold-700" />
            <span>Accreditations & Compliance</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
            Certified by Leading Regulatory Authorities
          </h2>
          <p className="text-sm text-gray-600">
            We adhere to statutory Ayurvedic Schedule T and international WHO-GMP pharmaceutical quality standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.name}
              className="bg-white rounded-3xl p-6 border border-herbal-border/80 shadow-subtle flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-800 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-base font-bold text-brand-950">
                  {cert.name}
                </h3>
                <span className="text-[10px] font-mono text-gold-700 bg-gold-50 px-2 py-0.5 rounded block">
                  {cert.code}
                </span>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {cert.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 text-[10px] font-semibold text-gray-400">
                {cert.body}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
