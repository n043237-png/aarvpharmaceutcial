import React from 'react';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-8">
      <div className="space-y-3 pb-6 border-b border-gray-200">
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
          Terms & Conditions
        </h1>
        <p className="text-xs text-gray-500">
          Effective: November 2026 • Commercial & Clinical Terms of Use
        </p>
      </div>

      <div className="prose prose-brand max-w-none text-xs sm:text-sm text-gray-700 leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">1. Acceptance of Terms</h2>
          <p>
            By accessing or placing orders through the AARV Pharmaceutical platform (aarvpharmaceutical.com / localhost), you agree to be bound by these Terms and Conditions and our statutory Ayurvedic disclaimers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">2. Classical Ayurvedic Licensing & Dispensing</h2>
          <p>
            All products formulated and manufactured by AARV Pharmaceutical are classified under Schedule T of the Drugs and Cosmetics Act, 1940 (Ayurvedic, Siddha and Unani drugs) under statutory state licensing authority HP-AYU-MFG-084. These formulations are prepared following classical pharmacopoeial treatises.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">3. Orders, Pricing & Fulfillment</h2>
          <p>
            Prices displayed on the website are in Indian Rupees (INR) and are inclusive of Goods and Services Tax (GST). Free Express Delivery is automatically accorded on retail orders exceeding ₹999. In the event of pricing typographical discrepancies, AARV reserves the right to correct orders prior to dispatch.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">4. Tele-Consultation Scope</h2>
          <p>
            Complimentary Ayurvedic consultations provided via phone or digital channels are intended for holistic lifestyle advice (Pathya-Apathya) and dosha balancing. They do not constitute emergency trauma care or surgical intervention.
          </p>
        </section>
      </div>
    </div>
  );
}
