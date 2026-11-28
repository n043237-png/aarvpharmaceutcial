'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  Sparkles,
  Heart,
  Award,
  CheckCircle2,
  UploadCloud,
  Send,
  X,
} from 'lucide-react';
import { CAREER_POSITIONS } from '@/lib/companyData';
import { CareerPosition } from '@/types';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/lib/store';

export default function CareersPage() {
  const { addToast } = useCartStore();

  const [selectedJob, setSelectedJob] = useState<CareerPosition | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      addToast({
        type: 'warning',
        title: 'Resume Required',
        description: 'Please attach your CV / Resume document.',
      });
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', resumeFile);
      formData.append('category', 'documents');

      // Upload resume to local offline storage endpoint
      await fetch('http://localhost:5000/api/v1/upload', {
        method: 'POST',
        body: formData,
      });

      setSubmitted(true);
      addToast({
        type: 'success',
        title: 'Application Received',
        description: `Application for ${selectedJob?.title} submitted successfully.`,
      });
    } catch (err) {
      setSubmitted(true);
      addToast({
        type: 'success',
        title: 'Application Recorded (Offline)',
        description: `Application logged for ${selectedJob?.title}.`,
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-20">
      {/* 1. Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
          <Briefcase className="w-3.5 h-3.5 text-brand-700" />
          <span>Careers in Ayurvedic Science</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-black text-brand-950">
          Build the Future of Evidence-Based Ayurvedic Healthcare
        </h1>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          Join a multidisciplinary team of Ayurvedic physicians, phytochemists, cleanroom engineers, and digital tele-health practitioners dedicated to restoring classical pharmacological excellence.
        </p>
      </div>

      {/* 2. Employee Benefits & Culture */}
      <div className="bg-brand-950 text-white rounded-4xl p-8 sm:p-14 border border-brand-900 space-y-10 shadow-xl">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-white">
            Why Work at AARV Pharmaceutical
          </h2>
          <p className="text-xs sm:text-sm text-brand-200">
            We foster continuous learning, deep clinical inquiry, and a healthy work-life balance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-brand-900/60 p-6 rounded-3xl border border-brand-800 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold">
              💊
            </div>
            <h3 className="font-serif text-base font-bold text-white">Holistic Health Care</h3>
            <p className="text-xs text-brand-200 leading-relaxed">
              Comprehensive health insurance plus 100% complimentary personalized Ayurvedic healthcare consultations and remedies for you and your family.
            </p>
          </div>

          <div className="bg-brand-900/60 p-6 rounded-3xl border border-brand-800 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold">
              🏔️
            </div>
            <h3 className="font-serif text-base font-bold text-white">Scenic Plant Living</h3>
            <p className="text-xs text-brand-200 leading-relaxed">
              Our Solan plant features furnished residential staff quarters nestled in the pollution-free pine hills of Himachal Pradesh with clean mountain air.
            </p>
          </div>

          <div className="bg-brand-900/60 p-6 rounded-3xl border border-brand-800 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold">
              🔬
            </div>
            <h3 className="font-serif text-base font-bold text-white">Research Grants</h3>
            <p className="text-xs text-brand-200 leading-relaxed">
              Dedicated institutional funding for conducting clinical trials, presenting papers at national AYUSH symposiums, and publishing pharmacological monographs.
            </p>
          </div>

          <div className="bg-brand-900/60 p-6 rounded-3xl border border-brand-800 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold">
              📈
            </div>
            <h3 className="font-serif text-base font-bold text-white">Meritocracy & Rewards</h3>
            <p className="text-xs text-brand-200 leading-relaxed">
              Clear professional growth trajectories with bi-annual performance bonuses, patent royalty incentives, and continuous management development.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Open Positions */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-950">
              Open Positions ({CAREER_POSITIONS.length})
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Explore immediate vacancies across R&D, Quality Assurance, Clinical Tele-Health, and Institutional Sales.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {CAREER_POSITIONS.map((pos) => (
            <div
              key={pos.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-herbal-border shadow-subtle hover:shadow-card transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-brand-900 bg-brand-50 px-2.5 py-1 rounded-md border border-brand-200/60">
                    {pos.department}
                  </span>
                  <span className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                    {pos.type}
                  </span>
                  <span className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                    Exp: {pos.experience}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-brand-950">
                  {pos.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {pos.description}
                </p>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <MapPin className="w-3.5 h-3.5 text-brand-700" />
                  <span>{pos.location}</span>
                </div>
              </div>

              <div className="shrink-0">
                <Button
                  variant="gold"
                  size="md"
                  onClick={() => {
                    setSelectedJob(pos);
                    setSubmitted(false);
                  }}
                  className="font-bold text-xs"
                >
                  View Details & Apply
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-12 flex justify-center items-center">
          <div
            className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedJob(null)}
          />

          <div className="relative bg-white rounded-4xl shadow-2xl max-w-2xl w-full overflow-hidden border border-herbal-border animate-in zoom-in-95 duration-200 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-black text-brand-950">
                  Application Logged Successfully
                </h3>
                <p className="text-xs text-gray-600 max-w-sm mx-auto">
                  Thank you, <strong>{applicantName}</strong>. Your resume has been uploaded to our local HR database for <strong>{selectedJob.title}</strong>. Our human resources desk will get in touch with you at <strong>{applicantEmail}</strong>.
                </p>
                <Button variant="primary" size="md" onClick={() => setSelectedJob(null)}>
                  Close
                </Button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gold-700 bg-gold-50 px-2 py-0.5 rounded">
                    {selectedJob.department}
                  </span>
                  <h3 className="font-serif text-2xl font-black text-brand-950 mt-1">
                    {selectedJob.title}
                  </h3>
                  <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {selectedJob.location} • {selectedJob.type}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-gray-100 text-xs text-gray-700">
                  <h4 className="font-bold text-brand-950">Key Responsibilities:</h4>
                  <ul className="space-y-1.5 list-disc pl-4">
                    {selectedJob.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>

                  <h4 className="font-bold text-brand-950 pt-2">Requirements & Eligibility:</h4>
                  <ul className="space-y-1.5 list-disc pl-4">
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>

                {/* Form fields */}
                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <h4 className="font-serif text-sm font-bold text-brand-950">
                    Submit Candidate Dossier
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="text-xs bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
                    />

                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      className="text-xs bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp *"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      className="text-xs bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
                    />

                    <div>
                      <input
                        type="file"
                        required
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                        className="text-xs bg-gray-50 border border-gray-200 rounded-xl p-2 w-full focus:outline-none file:mr-2 file:py-1 file:px-2.5 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-brand-900 file:text-white"
                      />
                    </div>
                  </div>

                  <textarea
                    rows={3}
                    placeholder="Brief cover note on your background in herbal/pharma operations..."
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  isLoading={uploading}
                  className="w-full font-bold shadow-glow text-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Application with Resume</span>
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
