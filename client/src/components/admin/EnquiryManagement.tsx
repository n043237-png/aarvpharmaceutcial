'use client';

import React, { useState } from 'react';
import {
  Inbox,
  Search,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  Building,
  Download,
  X,
  MessageSquare,
  UserCheck,
} from 'lucide-react';

interface EnquiryItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  inquiryType: string;
  organization?: string;
  message: string;
  status: 'NEW' | 'IN_PROGRESS' | 'RESOLVED';
  assignedTo?: string;
  adminNotes?: string;
  createdAt: string;
}

export function EnquiryManagement() {
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([
    {
      id: 'enq-101',
      name: 'Dr. Alok Nath Verma',
      email: 'alok.verma@ayurvedahospital.org',
      phone: '+91 98111 22334',
      subject: 'Institutional supply quote for Paralytic-Go Oil 200ml',
      inquiryType: 'Institutional Supply',
      organization: 'Himalayan Ayurvedic Hospital',
      message:
        'We require 150 units of Paralytic-Go oil monthly for our inpatient stroke rehabilitation ward. Kindly provide wholesale price schedule and batch analysis report.',
      status: 'NEW',
      assignedTo: 'Admin',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'enq-102',
      name: 'Sunita Mehra',
      email: 'sunita.mehra@gmail.com',
      phone: '+91 98222 33445',
      subject: 'Dosage inquiry for AARV Pileflix',
      inquiryType: 'Patient Care & Consult',
      message:
        'Can Pileflix be taken with lukewarm water before bedtime? Does it have any contraindications with diabetes medication? Seeking doctor guidance.',
      status: 'IN_PROGRESS',
      assignedTo: 'Dr. R. K. Sharma',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: 'enq-103',
      name: 'Prakash Chandra',
      email: 'prakash@chandramedicos.com',
      phone: '+91 98333 44556',
      subject: 'Distributorship for Lucknow division',
      inquiryType: 'Distributor Inquiry',
      organization: 'Chandra Medicos',
      message:
        'We are leading stockists in Aminabad, Lucknow covering 400+ pharmacies. We want to distribute your syrup range.',
      status: 'RESOLVED',
      assignedTo: 'Admin',
      adminNotes: 'Connected with Northern regional sales manager. Proposal dispatched.',
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    },
  ]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'NEW' | 'IN_PROGRESS' | 'RESOLVED'>('ALL');
  const [activeItem, setActiveItem] = useState<EnquiryItem | null>(null);
  const [replyNote, setReplyNote] = useState('');

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.subject.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = (id: string, status: 'NEW' | 'IN_PROGRESS' | 'RESOLVED') => {
    setEnquiries((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, status, adminNotes: replyNote || e.adminNotes } : e
      )
    );
    if (activeItem && activeItem.id === id) {
      setActiveItem({ ...activeItem, status, adminNotes: replyNote || activeItem.adminNotes });
    }
  };

  const handleExportCSV = () => {
    const headers = ['ID,Name,Email,Phone,Type,Subject,Status,Date'];
    const rows = enquiries.map(
      (e) =>
        `"${e.id}","${e.name}","${e.email}","${e.phone}","${e.inquiryType}","${e.subject}","${e.status}","${e.createdAt}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `aarv-enquiries-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads, sender, subject..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 text-neutral-900"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-neutral-100 p-1 rounded-xl text-xs">
            {(['ALL', 'NEW', 'IN_PROGRESS', 'RESOLVED'] as const).map((st) => (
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
          <span>Export Inquiries</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50/80 border-b border-neutral-200 text-neutral-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Sender & Organization</th>
                <th className="py-3.5 px-4">Subject & Type</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredEnquiries.map((e) => (
                <tr key={e.id} className="hover:bg-neutral-50/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-neutral-900">{e.name}</div>
                    {e.organization && (
                      <div className="text-[10px] text-neutral-500 flex items-center gap-1">
                        <Building className="w-3 h-3 text-neutral-400" />
                        <span>{e.organization}</span>
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-neutral-800 line-clamp-1">{e.subject}</div>
                    <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 text-[10px]">
                      {e.inquiryType}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-neutral-600 font-mono text-[11px]">
                    <div>{e.email}</div>
                    <div className="text-neutral-400">{e.phone}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        e.status === 'NEW'
                          ? 'bg-blue-100 text-blue-800'
                          : e.status === 'IN_PROGRESS'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {e.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-neutral-500 text-[11px]">
                    {new Date(e.createdAt).toLocaleDateString([], {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => {
                        setActiveItem(e);
                        setReplyNote(e.adminNotes || '');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-[11px] transition-colors"
                    >
                      Read & Action
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiry Detail Modal */}
      {activeItem && (
        <div className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-neutral-200 space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <div>
                <span className="text-[10px] uppercase font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full">
                  {activeItem.inquiryType}
                </span>
                <h3 className="font-bold text-neutral-900 text-base mt-1">
                  {activeItem.subject}
                </h3>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="p-1.5 rounded-lg bg-neutral-100 text-neutral-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-neutral-50 p-3 rounded-2xl border border-neutral-100">
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold">From</span>
                  <div className="font-bold text-neutral-900">{activeItem.name}</div>
                  <div className="text-neutral-500">{activeItem.phone}</div>
                  <div className="text-neutral-500 truncate">{activeItem.email}</div>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold">Organization</span>
                  <div className="font-bold text-neutral-900">{activeItem.organization || 'Individual'}</div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold mt-2 block">Status</span>
                  <span className="font-bold text-brand-800">{activeItem.status}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-neutral-400 uppercase font-bold">Message Content</span>
                <div className="p-3 bg-neutral-50 rounded-2xl border border-neutral-100 text-neutral-800 leading-relaxed mt-1 whitespace-pre-wrap">
                  {activeItem.message}
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-neutral-400 uppercase font-bold mb-1">
                  Internal Administrative / Doctor Notes
                </label>
                <textarea
                  rows={2}
                  value={replyNote}
                  onChange={(e) => setReplyNote(e.target.value)}
                  placeholder="Record callback summary, pricing sent, or consultation remarks..."
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(activeItem.id, 'IN_PROGRESS')}
                  className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold"
                >
                  Mark In Progress
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(activeItem.id, 'RESOLVED')}
                  className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold"
                >
                  Mark Resolved
                </button>
              </div>

              <button
                type="button"
                onClick={() => setActiveItem(null)}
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
