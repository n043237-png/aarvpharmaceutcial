'use client';

import React from 'react';
import { TIMELINE_EVENTS } from '@/lib/companyData';
import { Calendar } from 'lucide-react';

export const TimelineSection: React.FC = () => {
  return (
    <section className="py-20 bg-herbal-cream/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-brand-700" />
            <span>Company Milestones</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
            Over 30 Years of Clinical Progress
          </h2>
          <p className="text-sm text-gray-600">
            From an authentic herbal dispensary to an accredited pharmaceutical facility serving patients nationwide.
          </p>
        </div>

        <div className="relative border-l-2 border-brand-200 ml-4 sm:ml-32 space-y-12">
          {TIMELINE_EVENTS.map((event) => (
            <div key={event.year} className="relative pl-8 sm:pl-10 group">
              {/* Year Badge */}
              <div className="sm:absolute sm:-left-32 sm:top-0 sm:text-right sm:w-24 mb-2 sm:mb-0">
                <span className="font-serif text-2xl font-black text-brand-900 group-hover:text-gold-600 transition-colors">
                  {event.year}
                </span>
              </div>

              {/* Node Bullet */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-brand-800 group-hover:scale-125 transition-transform" />

              <div className="bg-white rounded-3xl p-6 border border-herbal-border shadow-subtle space-y-2">
                <h3 className="font-serif text-lg font-bold text-brand-950">
                  {event.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
