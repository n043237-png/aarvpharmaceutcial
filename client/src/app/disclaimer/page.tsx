import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-8">
      <div className="space-y-3 pb-6 border-b border-gray-200">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
          <span>Statutory Health Notice</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
          Medical & Pharmacological Disclaimer
        </h1>
        <p className="text-xs text-gray-500">
          Statutory Ayurvedic Advisory under Ministry of AYUSH Guidelines
        </p>
      </div>

      <div className="prose prose-brand max-w-none text-xs sm:text-sm text-gray-700 leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">1. Nature of Ayurvedic Formulations</h2>
          <p>
            The herbal formulations, classical churnas, medicated tailas, and therapeutic kwaths described on this platform are classical Ayurvedic proprietary and Shastriya medicines manufactured under statutory AYUSH licensing. They are formulated to restore balance to biological doshas (Vata, Pitta, Kapha) and support the body’s innate self-healing capabilities.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">2. Emergency Medical Care</h2>
          <p>
            Information provided on this website, in product monographs, or during free telephonic Vaidya consultations is not intended as a substitute for acute emergency medical intervention (such as acute myocardial infarction, acute stroke trauma, or severe acute surgical crises). In all such medical emergencies, immediate hospitalization and allopathic emergency care must be sought.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">3. Individual Biological Variation</h2>
          <p>
            Ayurvedic pharmacology recognizes that every individual possesses a distinct Prakriti (genetic-metabolic constitution). Therefore, therapeutic recovery timelines may vary based on chronicity of disease, digestive fire (Agni), adherence to dietetic restrictions (Pathya), and lifestyle factors.
          </p>
        </section>
      </div>
    </div>
  );
}
