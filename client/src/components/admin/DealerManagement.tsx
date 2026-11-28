'use client';

import React, { useState } from 'react';
import {
  Users2,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Plus,
  FileText,
  Phone,
  Mail,
  MapPin,
  X,
  Download,
  Building,
} from 'lucide-react';

interface DealerItem {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  gstNumber: string;
  city: string;
  state: string;
  address: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  documents: string[];
  notes?: string;
  createdAt: string;
}

export function DealerManagement() {
  const [dealers, setDealers] = useState<DealerItem[]>([
    {
      id: 'dlr-01',
      companyName: 'Sanjeevani Ayurvedic Distributors',
      contactPerson: 'Mr. Arvind Aggarwal',
      email: 'arvind@sanjeevanidist.com',
      phone: '+91 98200 44551',
      gstNumber: '07AAAAA0000A1Z5',
      city: 'New Delhi',
      state: 'Delhi',
      address: 'Plot 44, Okhla Industrial Area Phase-III, New Delhi',
      status: 'APPROVED',
      documents: ['/uploads/documents/sanjeevani_gst.pdf'],
      notes: 'Primary distribution partner for Northern India. Credit terms 30 days.',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'dlr-02',
      companyName: 'Vaidya Ratna Medical Agency',
      contactPerson: 'K. R. Venkatraman',
      email: 'venkat@vaidyaratnamed.in',
      phone: '+91 94440 88990',
      gstNumber: '33BBBBB1111B2Z8',
      city: 'Chennai',
      state: 'Tamil Nadu',
      address: '18 Triplicane High Road, Chennai - 600005',
      status: 'PENDING',
      documents: ['/uploads/documents/vaidya_drug_license.pdf'],
      notes: 'Submitted Wholesale Drug License & GST certificate. Awaiting territory assignment.',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: 'dlr-03',
      companyName: 'Marwar Herbs & Pharmaceuticals',
      contactPerson: 'Sohan Singh Rathore',
      email: 'sohan@marwarherbs.com',
      phone: '+91 94141 33221',
      gstNumber: '08CCCCC2222C3Z1',
      city: 'Jaipur',
      state: 'Rajasthan',
      address: 'G-12, RIICO Industrial Area, Mansarovar, Jaipur',
      status: 'APPROVED',
      documents: [],
      notes: 'Authorized wholesale stockist for Paralytic-Go Oil in Rajasthan.',
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    },
  ]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('ALL');
  const [selectedDealer, setSelectedDealer] = useState<DealerItem | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New dealer form
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    gstNumber: '',
    city: '',
    state: '',
    address: '',
    notes: '',
  });

  const filteredDealers = dealers.filter((d) => {
    const matchesSearch =
      d.companyName.toLowerCase().includes(search.toLowerCase()) ||
      d.contactPerson.toLowerCase().includes(search.toLowerCase()) ||
      d.city.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = (id: string, newStatus: 'APPROVED' | 'REJECTED') => {
    setDealers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: newStatus } : d))
    );
    if (selectedDealer && selectedDealer.id === id) {
      setSelectedDealer({ ...selectedDealer, status: newStatus });
    }
  };

  const handleCreateDealer = (e: React.FormEvent) => {
    e.preventDefault();
    const newDealer: DealerItem = {
      id: `dlr-${Date.now()}`,
      companyName: formData.companyName,
      contactPerson: formData.contactPerson,
      email: formData.email,
      phone: formData.phone,
      gstNumber: formData.gstNumber,
      city: formData.city,
      state: formData.state,
      address: formData.address,
      status: 'APPROVED',
      documents: [],
      notes: formData.notes,
      createdAt: new Date().toISOString(),
    };
    setDealers([newDealer, ...dealers]);
    setIsAddOpen(false);
  };

  const handleExportCSV = () => {
    const headers = ['Company,Contact,Phone,Email,GST,City,State,Status'];
    const rows = dealers.map(
      (d) =>
        `"${d.companyName}","${d.contactPerson}","${d.phone}","${d.email}","${d.gstNumber}","${d.city}","${d.state}","${d.status}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `aarv-dealers-${new Date().toISOString().split('T')[0]}.csv`);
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
              placeholder="Search dealer, contact, city..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 text-neutral-900"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-neutral-100 p-1 rounded-xl text-xs">
            {(['ALL', 'PENDING', 'APPROVED', 'REJECTED'] as const).map((st) => (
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

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setIsAddOpen(true)}
            className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 text-gold-300" />
            <span>Register Dealer</span>
          </button>
        </div>
      </div>

      {/* Dealers Table */}
      <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50/80 border-b border-neutral-200 text-neutral-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Agency / Wholesale Partner</th>
                <th className="py-3.5 px-4">Contact Person</th>
                <th className="py-3.5 px-4">GST / Tax ID</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredDealers.map((d) => (
                <tr key={d.id} className="hover:bg-neutral-50/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-neutral-900">{d.companyName}</div>
                    <div className="text-[10px] text-neutral-400 flex items-center gap-2 mt-0.5">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {d.email}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-neutral-800">{d.contactPerson}</div>
                    <div className="text-[10px] text-neutral-500 font-mono">{d.phone}</div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-neutral-600">
                    {d.gstNumber || 'Not Provided'}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="text-neutral-800 font-medium">
                      {d.city}, {d.state}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        d.status === 'APPROVED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : d.status === 'PENDING'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {d.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {d.status === 'PENDING' && (
                        <>
                          <button
                            onClick={() => handleUpdateStatus(d.id, 'APPROVED')}
                            title="Approve Wholesale Partner"
                            className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(d.id, 'REJECTED')}
                            title="Reject Application"
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => setSelectedDealer(d)}
                        className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-[11px] font-bold"
                      >
                        Details
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dealer Details Drawer */}
      {selectedDealer && (
        <div className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-neutral-200 space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <div className="flex items-center gap-2.5">
                <Building className="w-5 h-5 text-brand-700" />
                <h3 className="font-bold text-neutral-900 text-base">
                  {selectedDealer.companyName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDealer(null)}
                className="p-1.5 rounded-lg bg-neutral-100 text-neutral-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-neutral-50 p-3.5 rounded-2xl border border-neutral-100">
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold">Contact</span>
                  <div className="font-bold text-neutral-900">{selectedDealer.contactPerson}</div>
                  <div className="text-neutral-600">{selectedDealer.phone}</div>
                  <div className="text-neutral-600 truncate">{selectedDealer.email}</div>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold">GST Number</span>
                  <div className="font-mono font-bold text-neutral-900">{selectedDealer.gstNumber}</div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold mt-2 block">Status</span>
                  <span className="font-bold text-emerald-700">{selectedDealer.status}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-neutral-400 uppercase font-bold">Billing & Warehouse Address</span>
                <p className="text-neutral-700 bg-neutral-50 p-2.5 rounded-xl border border-neutral-100 mt-1">
                  {selectedDealer.address}, {selectedDealer.city}, {selectedDealer.state}
                </p>
              </div>

              {selectedDealer.notes && (
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold">Credit & Operations Notes</span>
                  <p className="text-neutral-700 bg-neutral-50 p-2.5 rounded-xl border border-neutral-100 mt-1">
                    {selectedDealer.notes}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-neutral-100 flex justify-end gap-2 text-xs">
              {selectedDealer.status === 'PENDING' && (
                <>
                  <button
                    onClick={() => handleUpdateStatus(selectedDealer.id, 'APPROVED')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold"
                  >
                    Approve Stockist
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedDealer.id, 'REJECTED')}
                    className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold"
                  >
                    Reject
                  </button>
                </>
              )}
              <button
                onClick={() => setSelectedDealer(null)}
                className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-700 font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Dealer Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-neutral-200 space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 className="font-bold text-neutral-900 text-base">Register B2B Dealer</h3>
              <button
                onClick={() => setIsAddOpen(false)}
                className="p-1.5 rounded-lg bg-neutral-100 text-neutral-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateDealer} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-neutral-700 mb-1">Company / Agency Name *</label>
                <input
                  type="text"
                  required
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="e.g. Ganga Ayurvedic Agencies"
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Contact Person *</label>
                  <input
                    type="text"
                    required
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">GST Number</label>
                  <input
                    type="text"
                    value={formData.gstNumber}
                    onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">Warehouse Address</label>
                <textarea
                  rows={2}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div className="pt-3 border-t border-neutral-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-700 text-white font-bold"
                >
                  Save Partner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
