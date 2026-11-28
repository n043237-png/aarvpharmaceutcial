'use client';

import React from 'react';
import { DOCTOR_ENDORSEMENTS } from '@/lib/companyData';
import { Stethoscope, CheckCircle2 } from 'lucide-react';

export const DoctorRecommendations: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
            <Stethoscope className="w-3.5 h-3.5 text-brand-700" />
            <span>Clinical Endorsements</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-950">
            Recommended by Senior Ayurvedic Vaidyas & Surgeons
          </h2>
          <p className="text-sm text-gray-600">
            See why leading Ayurvedic hospital department heads prescribe AARV formulations for outpatient care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {DOCTOR_ENDORSEMENTS.map((doc) => (
            <div
              key={doc.name}
              className="bg-brand-950 text-white rounded-4xl p-8 border border-brand-900 shadow-xl flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold text-xl">
                    👨‍⚕️
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-gold-400 font-semibold">{doc.degrees}</p>
                    <p className="text-[11px] text-brand-300">{doc.institution}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-brand-100/90 leading-relaxed italic">
                  &ldquo;{doc.statement}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-brand-900 text-xs text-brand-300 flex items-center justify-between">
                <span>Specialization: <strong className="text-white">{doc.specialty}</strong></span>
                <span className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
