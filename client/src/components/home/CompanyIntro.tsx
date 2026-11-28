'use client';

import React from 'react';
import Link from 'next/link';
import { Leaf, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const CompanyIntro: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl bg-gradient-to-br from-brand-50 to-herbal-cream p-8 sm:p-10 border border-herbal-border/80 space-y-6 text-center shadow-subtle">
              <div className="w-16 h-16 rounded-2xl bg-brand-900 text-gold-400 font-serif font-black text-2xl flex items-center justify-center mx-auto shadow-md">
                🌿
              </div>
              <h3 className="font-serif text-2xl font-bold text-brand-950">
                Remedial Powers of Nature
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                All formulations are made from pure extracts of herbs, fruits, seeds, roots, gum, flowers, and latex.
              </p>
              <div className="pt-2 border-t border-gray-200/80 flex items-center justify-around text-xs text-brand-900 font-semibold">
                <span>0% Sulphates</span>
                <span>•</span>
                <span>0% Parabens</span>
                <span>•</span>
                <span>100% Handmade</span>
              </div>
            </div>
          </div>

          {/* Right Narrative from official website */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
              <Leaf className="w-3.5 h-3.5 text-brand-700" />
              <span>About AARV Ayurveda</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950 leading-tight">
              An Envision of Dreams, Driven by Compassion
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <strong>AARV Ayurveda</strong> strongly believes in creating value for its people, society, and also its esteemed customers. It has evolved over the years with compassion running into its essence.
            </p>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              Ayurveda is an understanding of the remedial powers of nature. All Ayurvedic formulations are made from extracts of herbs, fruits, seeds, roots, gum, flowers, and latex.
            </p>

            <p className="text-sm text-gray-600 leading-relaxed">
              Ayurveda works to cure diseases from the root by focusing on regaining balance with bodily forces rightly called <em>doshas</em>. The use of natural and authentic ingredients with no added preservatives makes the entire process 100% safe to use.
            </p>

            <ul className="space-y-2 pt-1 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Handcrafted according to authentic, old Ayurvedic traditions</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero added artificial preservatives, parabens, or sulphates</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Immunity-boosting and overall wellness formulations</span>
              </li>
            </ul>

            <div className="pt-3 flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button variant="primary" size="md">
                  <span>Explore All Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="md">
                  Read Our Vision
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
