'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  Search,
  CheckCircle2,
  XCircle,
  FileText,
  Download,
  Mail,
  Phone,
  Clock,
  X,
  UserCheck,
} from 'lucide-react';

interface ApplicationItem {
  id: string;
  applicantName: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  currentCtc?: string;
  expectedCtc?: string;
  noticePeriod?: string;
  coverNote?: string;
  resumeUrl: string;
  status: 'PENDING' | 'SHORTLISTED' | 'INTERVIEWED' | 'HIRED' | 'REJECTED';
  hrNotes?: string;
  createdAt: string;
}

export function CareerManagement() {
  const [applications, setApplications] = useState<ApplicationItem[]>([
    {
      id: 'app-001',
      applicantName: 'Dr. Vivek Sharma',
      email: 'dr.vivek.ayur@gmail.com',
      phone: '+91 98450 11223',
      position: 'Senior Ayurvedic Formulation Scientist (R&D)',
      experience: '7 Years',
      currentCtc: '₹ 12,00,000 P.A.',
      expectedCtc: '₹ 15,00,000 P.A.',
      noticePeriod: '30 Days',
      coverNote:
        'Gold medalist from Gujarat Ayurved University with 7 years formulation development experience in Rasashastra & classical asavas/arishthas. Authored 4 papers on HPLC marker standardization.',
      resumeUrl: '/uploads/resumes/dr_vivek_sharma_cv.pdf',
      status: 'SHORTLISTED',
      hrNotes: 'Strong research credentials. Scheduled for technical interview with Head of R&D.',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'app-002',
      applicantName: 'Pooja Kashyap',
      email: 'pooja.kashyap@biotech.ac.in',
      phone: '+91 98104 55667',
      position: 'Quality Control / HPLC Analyst',
      experience: '4 Years',
      currentCtc: '₹ 6,50,000 P.A.',
      expectedCtc: '₹ 8,50,000 P.A.',
      noticePeriod: '15 Days',
      coverNote:
        'M.Sc Analytical Chemistry with 4 years handling HPLC, GC-MS, and heavy metal atomic absorption spectroscopy in GMP pharma plant.',
      resumeUrl: '/uploads/resumes/pooja_kashyap_resume.pdf',
      status: 'INTERVIEWED',
      hrNotes: 'Completed round 1 technical interview. Awaiting lab practical evaluation in Solan.',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
    },
    {
      id: 'app-003',
      applicantName: 'Rajesh Nair',
      email: 'rajesh.nair@pharmaops.com',
      phone: '+91 98711 99881',
      position: 'Production Manager - Solan Facility',
      experience: '10 Years',
      currentCtc: '₹ 16,00,000 P.A.',
      expectedCtc: '₹ 20,00,000 P.A.',
      noticePeriod: 'Immediate',
      coverNote:
        '10 years leading sterile liquids, herbal tablets, and oil packaging operations under WHO-GMP compliance at Baddi industrial hub.',
      resumeUrl: '/uploads/resumes/rajesh_nair_cv.pdf',
      status: 'PENDING',
      hrNotes: 'Under review by Plant Operations Director.',
      createdAt: new Date(Date.now() - 345600000).toISOString(),
    },
  ]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'SHORTLISTED' | 'INTERVIEWED' | 'HIRED'>('ALL');
  const [selectedCandidate, setSelectedCandidate] = useState<ApplicationItem | null>(null);
  const [notesInput, setNotesInput] = useState('');

  const filteredApps = applications.filter((a) => {
    const matchesSearch =
      a.applicantName.toLowerCase().includes(search.toLowerCase()) ||
      a.position.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = (
    id: string,
    status: 'PENDING' | 'SHORTLISTED' | 'INTERVIEWED' | 'HIRED' | 'REJECTED'
  ) => {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status, hrNotes: notesInput || a.hrNotes } : a
      )
    );
    if (selectedCandidate && selectedCandidate.id === id) {
      setSelectedCandidate({
        ...selectedCandidate,
        status,
        hrNotes: notesInput || selectedCandidate.hrNotes,
      });
    }
  };

  const handleExportCSV = () => {
    const headers = ['Applicant,Position,Experience,Phone,Email,Status,Date'];
    const rows = applications.map(
      (a) =>
        `"${a.applicantName}","${a.position}","${a.experience}","${a.phone}","${a.email}","${a.status}","${a.createdAt}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `aarv-career-applications-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidate, role, email..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 text-neutral-900"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-neutral-100 p-1 rounded-xl text-xs">
            {(['ALL', 'PENDING', 'SHORTLISTED', 'INTERVIEWED', 'HIRED'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-lg font-bold text-[11px] transition-all ${
                  statusFilter === st
                    ? 'bg-white text-brand-900 shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold transition-all flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Candidates</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50/80 border-b border-neutral-200 text-neutral-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Candidate Name</th>
                <th className="py-3.5 px-4">Target Role</th>
                <th className="py-3.5 px-4">Experience</th>
                <th className="py-3.5 px-4">Resume File</th>
                <th className="py-3.5 px-4">Recruitment Stage</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredApps.map((a) => (
                <tr key={a.id} className="hover:bg-neutral-50/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-neutral-900">{a.applicantName}</div>
                    <div className="text-[10px] text-neutral-500 flex items-center gap-2">
                      <span>{a.email}</span> • <span>{a.phone}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-neutral-800">
                    {a.position}
                  </td>
                  <td className="py-3.5 px-4 text-neutral-600 font-medium">
                    {a.experience}
                  </td>
                  <td className="py-3.5 px-4">
                    <a
                      href={a.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-800 font-bold text-[10px] border border-brand-200/80 transition-colors"
                    >
                      <FileText className="w-3 h-3" />
                      <span>PDF Document</span>
                    </a>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        a.status === 'HIRED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : a.status === 'SHORTLISTED'
                          ? 'bg-blue-100 text-blue-800'
                          : a.status === 'INTERVIEWED'
                          ? 'bg-purple-100 text-purple-800'
                          : a.status === 'REJECTED'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => {
                        setSelectedCandidate(a);
                        setNotesInput(a.hrNotes || '');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-[11px] transition-colors"
                    >
                      Review Candidate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Candidate Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-neutral-200 space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-brand-700" />
                <div>
                  <h3 className="font-bold text-neutral-900 text-base">
                    {selectedCandidate.applicantName}
                  </h3>
                  <p className="text-xs text-neutral-500">{selectedCandidate.position}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCandidate(null)}
                className="p-1.5 rounded-lg bg-neutral-100 text-neutral-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-neutral-50 p-3 rounded-2xl border border-neutral-100">
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold">Contact</span>
                  <div className="text-neutral-800 font-semibold">{selectedCandidate.phone}</div>
                  <div className="text-neutral-600 truncate">{selectedCandidate.email}</div>
                  <div className="text-neutral-500 mt-1">Exp: {selectedCandidate.experience}</div>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold">CTC & Notice</span>
                  <div className="text-neutral-800">Current: {selectedCandidate.currentCtc || 'N/A'}</div>
                  <div className="text-neutral-800 font-bold">Expected: {selectedCandidate.expectedCtc || 'N/A'}</div>
                  <div className="text-neutral-600">Notice: {selectedCandidate.noticePeriod || 'Standard'}</div>
                </div>
              </div>

              {selectedCandidate.coverNote && (
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold">Candidate Cover Note</span>
                  <p className="p-3 bg-neutral-50 rounded-2xl border border-neutral-100 text-neutral-700 leading-relaxed mt-1">
                    {selectedCandidate.coverNote}
                  </p>
                </div>
              )}

              <div>
                <label className="block text-[10px] text-neutral-400 uppercase font-bold mb-1">
                  HR Interview Assessment & Feedback
                </label>
                <textarea
                  rows={2}
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  placeholder="Record technical interview evaluation, salary discussion, or joining date..."
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedCandidate.id, 'SHORTLISTED')}
                  className="px-2.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold"
                >
                  Shortlist
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedCandidate.id, 'INTERVIEWED')}
                  className="px-2.5 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold"
                >
                  Interviewed
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedCandidate.id, 'HIRED')}
                  className="px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold"
                >
                  Hire
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedCandidate.id, 'REJECTED')}
                  className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 font-bold"
                >
                  Reject
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-700 font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
