import React from 'react';
import Link from 'next/link';
import { Leaf, Package, Truck, Phone, Mail, MapPin } from 'lucide-react';
import { CLIENT_CONCERNS } from '@/lib/mockClientData';
import { BrandLogo } from '@/components/ui/BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-950 text-white border-t border-brand-900 mt-20">
      {/* Trust Highlights Ribbon */}
      <div className="border-b border-brand-900/60 bg-brand-900/40 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-brand-800/80 text-gold-400 flex items-center justify-center">
              <Leaf className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-white">Natural Botanicals</h4>
            <p className="text-xs text-brand-200">Pure herbal & Ayurvedic ingredients</p>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-brand-800/80 text-gold-400 flex items-center justify-center">
              <Package className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-white">Quality Packaging</h4>
            <p className="text-xs text-brand-200">Sealed & protected for maximum freshness</p>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-brand-800/80 text-gold-400 flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-white">Pan-India Delivery</h4>
            <p className="text-xs text-brand-200">Free shipping on orders above ₹999</p>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-brand-800/80 text-gold-400 flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-white">Customer Support</h4>
            <p className="text-xs text-brand-200">Direct phone & WhatsApp assistance</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Bio */}
          <div className="space-y-4">
            <BrandLogo size="md" variant="light" showSubtitle={false} />
            <p className="text-sm text-brand-200 leading-relaxed">
              AARV Pharmaceutical prepares authentic Ayurvedic oils, powders, and wellness formulations using traditional decoctions and standardized botanical ingredients.
            </p>
          </div>

          {/* Target Health Concerns */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Shop By Concern
            </h5>
            <ul className="space-y-2 text-sm text-brand-200">
              {CLIENT_CONCERNS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/concern/${c.slug}`}
                    className="hover:text-gold-300 transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Quick Links
            </h5>
            <ul className="space-y-2 text-sm text-brand-200">
              <li>
                <Link href="/" className="hover:text-gold-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-gold-300 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-gold-300 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-300 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-gold-300 transition-colors text-gold-400/90 font-medium">
                  Admin & Staff Portal →
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Contact */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Contact & Support
            </h5>
            <div className="space-y-2.5 text-sm text-brand-200">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="mailto:care@aarvpharmaceutical.com" className="hover:text-white">
                  care@aarvpharmaceutical.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span className="text-xs text-brand-300">
                  AARV Pharmaceutical, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="border-t border-brand-900/80 mt-12 pt-8 text-xs text-brand-300/80 space-y-3">
          <p>
            *Disclaimer: The statements made regarding these herbal formulations are intended for informational purposes and general wellness. Please consult a qualified healthcare provider for personalized medical advice.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-brand-400 pt-2">
            <span>&copy; {new Date().getFullYear()} AARV Pharmaceutical. All rights reserved.</span>
            <div className="flex gap-4 text-brand-300">
              <Link href="/about" className="hover:underline">Privacy Policy</Link>
              <Link href="/about" className="hover:underline">Terms of Service</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
