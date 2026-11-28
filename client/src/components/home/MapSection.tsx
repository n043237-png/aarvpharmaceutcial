'use client';

import React from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

export const MapSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Facility Location Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-brand-700" />
              <span>Plant & Office Locations</span>
            </div>

            <h2 className="font-serif text-3xl font-extrabold text-brand-950">
              Visit or Contact Our Himalayan Facility
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-gray-700">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-herbal-cream/60 border border-herbal-border">
                <MapPin className="w-5 h-5 text-brand-800 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold text-brand-950">Manufacturing & Extraction Plant:</strong>
                  <span>AARV Pharmaceutical Industrial Complex, Plot 14-B, Pharmaceutical Zone, Solan - 173229, Himachal Pradesh, India</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-herbal-cream/60 border border-herbal-border">
                <MapPin className="w-5 h-5 text-brand-800 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold text-brand-950">Corporate Tele-Consultation Hub:</strong>
                  <span>AARV Ayurveda House, 4th Floor, Sector 12, Dwarka, New Delhi - 110075, India</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4 text-brand-700 shrink-0" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4 text-brand-700 shrink-0" />
                  <span>care@aarvpharmaceutical.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Embed Representation */}
          <div className="lg:col-span-7">
            <div className="rounded-4xl overflow-hidden border border-herbal-border shadow-card aspect-16/10 relative bg-gray-100 flex flex-col justify-between">
              {/* Responsive Google Maps Iframe */}
              <iframe
                title="AARV Pharmaceutical Manufacturing Complex Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109482.02237887375!2d77.03450917028807!3d30.908355208920153!2m3!1f0!2f0!3f0!3m2!1i1024!2i786!4f13.1!3m3!1m2!1s0x390f840000000001%3A0x1!2sSolan%2C%20Himachal%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 absolute inset-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-floating border border-gray-200 flex items-center justify-between text-xs text-brand-950 z-10">
                <div className="flex items-center gap-2 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>AYUSH Schedule T Licensed Manufacturing Unit</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Solan,Himachal+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-brand-800 hover:underline"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
