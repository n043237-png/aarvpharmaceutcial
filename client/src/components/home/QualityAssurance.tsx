'use client';

import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

const STAGES = [
  {
    stage: 'Stage 01',
    name: 'Raw Botanical Quarantine & Assay',
    checks: ['Macroscopic taxonomic identification', 'Moisture & foreign organic matter audit', 'Microbiological pathogen screening', 'Heavy metal clearance before milling'],
  },
  {
    stage: 'Stage 02',
    name: 'Decoction & Extraction Control',
    checks: ['Digital thermostatic monitoring (65°C - 70°C)', 'Continuous agitation in pure copper vessels', 'Kshirapaka milk-fat emulsion completion (Sneha Siddhi)', 'Moisture elimination verification (Phenodgama)'],
  },
  {
    stage: 'Stage 03',
    name: 'In-Process Analytical Standardization',
    checks: ['HPLC active phytoconstituent quantification', 'Refractive index & specific gravity assay', 'Acid value & peroxide value lipid freshness audit', 'pH and viscosity stabilization verification'],
  },
  {
    stage: 'Stage 04',
    name: 'Finished Packaging & NABL Signoff',
    checks: ['Nitrogen-flushed hermetic cap torque inspection', 'Induction seal integrity leak testing', 'Third-party NABL certificate generation', 'QR-coded batch trace record archiving'],
  },
];

export const QualityAssurance: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-700" />
            <span>Strict Batch Governance</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
            4-Stage Pharmacological Quality Assurance
          </h2>
          <p className="text-sm text-gray-600">
            Every bottle and jar undergoes four separate checkpoints before reaching our patients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAGES.map((s) => (
            <div
              key={s.stage}
              className="bg-herbal-cream/50 rounded-3xl p-6 border border-herbal-border space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-xs uppercase font-extrabold tracking-widest text-gold-700 bg-gold-100/70 px-2.5 py-1 rounded-full inline-block">
                  {s.stage}
                </span>
                <h3 className="font-serif text-base font-bold text-brand-950">
                  {s.name}
                </h3>
                <ul className="space-y-2 pt-2 border-t border-gray-200/60">
                  {s.checks.map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-[10px] text-gray-400 font-semibold pt-3 border-t border-gray-200">
                100% Documented Batch Record
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
