'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CLIENT_CONCERNS } from '@/lib/mockClientData';

export const ConcernGrid: React.FC = () => {
  return (
    <section className="py-20 bg-herbal-cream/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-brand-700" />
            <span>Targeted Clinical Relief</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
            Shop By Health Concern
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Ayurveda does not mask symptoms. Choose your core physiological concern for specialized herbal decoctions and therapeutic lipids.
          </p>
        </div>

        {/* 5-Column Concern Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {CLIENT_CONCERNS.map((c, idx) => (
            <Link
              key={c.id}
              href={`/concern/${c.slug}`}
              className="group bg-white rounded-3xl p-6 border border-herbal-border/80 shadow-subtle hover:shadow-floating hover:border-brand-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Icon & Counter Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg text-white shadow-sm group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: c.colorCode || '#276E4B' }}
                  >
                    0{idx + 1}
                  </div>
                  <span className="text-xs font-semibold text-gray-400 group-hover:text-brand-700">
                    Remedies &rarr;
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-brand-950 group-hover:text-brand-800 transition-colors mb-2">
                  {c.name}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">
                  {c.tagline}
                </p>

                {/* Symptom Tags */}
                <div className="space-y-1.5 pt-2 border-t border-gray-100">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">
                    Addresses:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {c.symptoms.slice(0, 2).map((sym) => (
                      <span
                        key={sym}
                        className="text-[10px] font-medium bg-gray-50 text-gray-600 px-2 py-0.5 rounded-md"
                      >
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-brand-800 group-hover:text-brand-900">
                <span>Explore Protocol</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
