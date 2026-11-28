'use client';

import React from 'react';
import Link from 'next/link';
import { PhoneCall, Mail, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const ContactCTA: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        <h2 className="font-serif text-3xl sm:text-4xl font-black text-white max-w-2xl mx-auto leading-tight">
          Need Assistance with Products or Placing an Order?
        </h2>

        <p className="text-sm sm:text-base text-brand-200 max-w-xl mx-auto">
          Our team is available to assist you with dosage directions, product inquiries, and direct orders.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a href="tel:+919876543210" className="w-full sm:w-auto">
            <Button variant="gold" size="lg" className="w-full sm:w-auto font-bold shadow-glow">
              <PhoneCall className="w-4 h-4" />
              <span>Call: +91 98765 43210</span>
            </Button>
          </a>

          <Link href="/contact" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-brand-400 text-white hover:bg-brand-800"
            >
              <Mail className="w-4 h-4 text-gold-400" />
              <span>Send Message</span>
            </Button>
          </Link>

          <a
            href="/catalogues/aarv-product-catalogue.pdf"
            download="AARV-Pharmaceutical-Product-Catalogue.pdf"
            className="w-full sm:w-auto"
          >
            <Button
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto text-brand-100 hover:text-white border border-brand-700/60 hover:bg-brand-800/60"
            >
              <Download className="w-4 h-4 text-gold-400" />
              <span>Download Catalogue</span>
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
