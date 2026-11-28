'use client';

import React from 'react';
import { Leaf, Hand, ShieldCheck, HeartPulse, Zap, Globe } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Leaf,
      title: 'Natural',
      description: 'All products are completely free from sulphates, parabens, and synthetic additives.',
      color: 'bg-emerald-100 text-emerald-800',
    },
    {
      icon: Hand,
      title: 'Handmade',
      description: 'Staying true to old Ayurvedic traditions, all our formulations are carefully handcrafted.',
      color: 'bg-amber-100 text-amber-800',
    },
    {
      icon: ShieldCheck,
      title: 'Immunity Boosting',
      description: 'Formulated to help strengthen the body’s natural defense mechanisms and resilience.',
      color: 'bg-blue-100 text-blue-800',
    },
    {
      icon: HeartPulse,
      title: 'Overall Health',
      description: 'Works to cure from the root by regaining balance with bodily forces (doshas) for overall wellness.',
      color: 'bg-rose-100 text-rose-800',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'We prioritize our customers to ensure prompt, dependable delivery across India.',
      color: 'bg-purple-100 text-purple-800',
    },
    {
      icon: Globe,
      title: 'Online Availability',
      description: 'Accessible across leading online channels with dedicated customer assistance.',
      color: 'bg-teal-100 text-teal-800',
    },
  ];

  return (
    <section id="features" className="py-20 bg-herbal-cream/40 border-b border-herbal-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-700 bg-gold-100 px-3 py-1 rounded-full">
            Why Choose Us
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-black text-brand-950 uppercase tracking-tight">
            Our Features
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Formulated according to authentic Ayurvedic principles with compassion at our essence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="bg-white rounded-3xl p-7 border border-herbal-border/80 shadow-subtle hover:shadow-card hover:border-brand-400 transition-all duration-300 space-y-4"
              >
                <div className={`w-12 h-12 rounded-2xl ${feat.color} flex items-center justify-center shadow-xs`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-brand-950">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
