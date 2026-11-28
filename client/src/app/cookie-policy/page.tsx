import React from 'react';

export default function CookiePolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-8">
      <div className="space-y-3 pb-6 border-b border-gray-200">
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
          Cookie & Local Session Policy
        </h1>
        <p className="text-xs text-gray-500">
          Last updated: 24 November 2026 • Localhost Privacy Standards
        </p>
      </div>

      <div className="prose prose-brand max-w-none text-xs sm:text-sm text-gray-700 leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">1. What Are Local Storage & Cookies?</h2>
          <p>
            Our website uses browser `localStorage` and minimal HTTP-only session cookies to remember your healing shopping bag contents, active comparison selections, and authenticated administrative session state.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">2. Zero Third-Party Advertising Trackers</h2>
          <p>
            Unlike commercial platforms that embed invasive advertising pixels (e.g. Meta, Google Remarketing, TikTok), AARV Pharmaceutical maintains an offline-first architecture with zero third-party advertising cookie trackers. Your browsing habits remain strictly confidential to your local device.
          </p>
        </section>
      </div>
    </div>
  );
}
