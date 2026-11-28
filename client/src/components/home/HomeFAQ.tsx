'use client';

import React from 'react';
import Link from 'next/link';
import { FAQ_ITEMS } from '@/lib/companyData';
import { HelpCircle, ArrowRight } from 'lucide-react';

export const HomeFAQ: React.FC = () => {
  const ayurvedicFaqs = FAQ_ITEMS.slice(0, 4);

  return (
    <section id="faq" className="py-20 bg-white border-t border-herbal-border/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Matching Official Site */}
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-brand-700" />
            <span>Ayurvedic Knowledge</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-brand-950 tracking-tight">
            FAQ
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium">
            Some of the most asked questions about ayurvedic products
          </p>
        </div>

        {/* 2-Column Grid Matching Official AARV Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {ayurvedicFaqs.map((item) => (
            <div
              key={item.id}
              className="bg-herbal-cream/40 rounded-3xl p-7 border border-herbal-border/80 space-y-3 shadow-subtle hover:shadow-card hover:border-brand-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-950 leading-snug">
                  {item.question}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All FAQs Link */}
        <div className="mt-12 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-800 hover:text-brand-950 hover:underline"
          >
            <span>Have questions about ordering or shipping? View all FAQs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
