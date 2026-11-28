'use client';

import React from 'react';
import Link from 'next/link';
import {
  Leaf,
  Target,
  Eye,
  Heart,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Hand,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AboutPage() {
  return (
    <div className="space-y-20 py-12 sm:py-16">
      {/* 1. Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
          <Leaf className="w-3.5 h-3.5 text-brand-700" />
          <span>AARV Ayurveda • Official Vision</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-black text-brand-950 max-w-3xl mx-auto leading-tight">
          An Envision of Dreams, Built on Compassion
        </h1>

        <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
          AARV Ayurveda strongly believes in creating value for our people, society, and our esteemed customers. It has evolved over the years with compassion running into its essence.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold text-brand-900">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>0% Sulphates & Parabens</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Handmade Following Old Traditions</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Remedial Powers of Nature</span>
          </div>
        </div>
      </section>

      {/* 2. Core Philosophy from Official aarvpharmaceutical.com */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
              The Science of Life & Nature
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              Ayurveda is an understanding of the remedial powers of nature. All Ayurvedic formulations are made from extracts of herbs, fruits, seeds, roots, gum, flowers, and latex.
            </p>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              Ayurveda works to cure diseases from the root by focusing on regaining balance with bodily forces rightly called <em>doshas</em>. The fact that there are no side effects from Ayurvedic medication makes it a preferred option. The use of natural, authentic ingredients with no added preservatives makes the entire process 100% safe to use.
            </p>

            <div className="pt-3">
              <Link href="/shop">
                <Button variant="primary" size="md">
                  <span>Browse Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-gradient-to-br from-brand-900 to-brand-950 rounded-3xl p-8 sm:p-10 text-white shadow-card space-y-5">
            <h3 className="font-serif text-2xl font-bold text-gold-400">
              Our Authentic Highlights
            </h3>
            <ul className="space-y-4 text-sm text-brand-100">
              <li className="flex items-start gap-3">
                <Leaf className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <strong className="text-white block">Natural</strong>
                  <span className="text-xs text-brand-200">All products are completely free from sulphates and parabens.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Hand className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <strong className="text-white block">Handmade</strong>
                  <span className="text-xs text-brand-200">Staying true to old Ayurvedic traditions, all products are handcrafted.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <strong className="text-white block">Immunity Boosting</strong>
                  <span className="text-xs text-brand-200">Formulated to help strengthen the body’s natural defense and immunity.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-purple-400 mt-0.5 shrink-0" />
                <div>
                  <strong className="text-white block">Fast Delivery</strong>
                  <span className="text-xs text-brand-200">Prioritizes our customers to ensure quick and efficient dispatch.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Contact & Inquiries */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-950">
          Have Questions for AARV Ayurveda?
        </h2>
        <p className="text-sm text-gray-600">
          Reach out directly to our team via email or call our care desk.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="mailto:care@aarvpharmaceutical.com">
            <Button variant="primary" size="md">
              <span>Email: care@aarvpharmaceutical.com</span>
            </Button>
          </a>
          <Link href="/contact">
            <Button variant="outline" size="md">
              Contact Page
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
