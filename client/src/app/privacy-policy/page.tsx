import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-8">
      <div className="space-y-3 pb-6 border-b border-gray-200">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5 text-brand-700" />
          <span>Patient Data Privacy</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
          Privacy Policy
        </h1>
        <p className="text-xs text-gray-500">
          Last updated: 24 November 2026 • AARV Pharmaceutical Data Governance
        </p>
      </div>

      <div className="prose prose-brand max-w-none text-xs sm:text-sm text-gray-700 leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">1. Offline-First Data Architecture & Local Storage</h2>
          <p>
            AARV Pharmaceutical operates on an offline-first localhost architecture. Unlike conventional web applications that transmit sensitive clinical histories and patient medical records to third-party public clouds (such as Firebase, AWS, or Supabase), your clinical consultation dossiers, inquiries, and uploaded medical prescriptions remain strictly stored locally within our secure on-premise infrastructure.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">2. Collection of Patient Information</h2>
          <p>
            When scheduling an Ayurvedic Doctor consultation or ordering a formulation, we collect only the necessary identification data:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Contact details: Name, phone number, email address, shipping delivery address.</li>
            <li>Clinical symptoms: Age, gender, reported duration of symptoms, and self-described health concerns.</li>
            <li>Uploaded documents: Medical laboratory reports or previous prescriptions uploaded for doctor review.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">3. Non-Disclosure & Patient Confidentiality</h2>
          <p>
            Your health information is reviewed solely by licensed Ayurvedic medical practitioners (BAMS, MD) and authorized dispensary personnel. We do not sell, rent, license, or monetize patient data to pharmaceutical marketing brokers or third-party advertising trackers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-lg font-bold text-brand-950">4. Contact our Data Officer</h2>
          <p>
            For any inquiries regarding data deletion or records inspection, contact our compliance desk at{' '}
            <a href="mailto:care@aarvpharmaceutical.com" className="text-brand-800 underline font-semibold">
              care@aarvpharmaceutical.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
