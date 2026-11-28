'use client';

import React, { useState } from 'react';
import { X, FileText, CheckCircle2, ShieldCheck, Send } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';

export const QuoteModal: React.FC = () => {
  const { isQuoteModalOpen, closeQuoteModal, quoteProduct, addToast } = useCartStore();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    inquiryType: 'Product Quote',
    quantity: '100 units',
    message: quoteProduct
      ? `Inquiry regarding bulk institutional supply of ${quoteProduct.name} (${quoteProduct.sku}).`
      : 'Inquiry regarding bulk Ayurvedic pharmacy supply.',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isQuoteModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      addToast({
        type: 'success',
        title: 'Quote Request Dispatched',
        description: 'Our institutional pharmacy liaison will contact you within 24 hours.',
      });
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-12 flex justify-center items-center">
      <div
        className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm transition-opacity"
        onClick={closeQuoteModal}
      />

      <div className="relative bg-white rounded-4xl shadow-2xl max-w-xl w-full overflow-hidden border border-herbal-border animate-in zoom-in-95 duration-200 p-6 sm:p-8">
        <button
          onClick={closeQuoteModal}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-black text-brand-950">
              Quotation Request Received
            </h3>
            <p className="text-xs text-gray-600 max-w-sm mx-auto">
              Thank you, <strong>{form.name}</strong>. Our institutional distribution department has logged your docket. We will provide bulk rate sheets and NABL assay certificates directly to <strong>{form.email}</strong>.
            </p>
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setSubmitted(false);
                closeQuoteModal();
              }}
            >
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-gold-100 text-gold-950 text-[10px] font-bold uppercase tracking-wider">
                <FileText className="w-3.5 h-3.5 text-gold-700" />
                <span>B2B & Institutional Supply</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-black text-brand-950">
                Request Formulation Quotation
              </h3>
              <p className="text-xs text-gray-500">
                Direct procurement rates for hospitals, clinics, Ayurvedic distributors, and wellness centers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Contact Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. K. K. Verma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="procurement@hospital.org"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Hospital / Clinic / Organization</label>
                <input
                  type="text"
                  placeholder="Apex Wellness Center"
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Inquiry Purpose</label>
                <select
                  value={form.inquiryType}
                  onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                  className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  <option>Product Quote</option>
                  <option>Institutional Hospital Supply</option>
                  <option>Regional Distributorship</option>
                  <option>Contract Herbal Formulation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Estimated Quantity Required</label>
                <input
                  type="text"
                  placeholder="e.g. 200 bottles / monthly"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Specific Formulation Notes</label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              isLoading={loading}
              className="w-full font-bold shadow-glow"
            >
              <Send className="w-4 h-4" />
              <span>Submit Formal Quote Request</span>
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
