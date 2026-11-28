'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Building2,
  Factory,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/lib/store';

export default function ContactPage() {
  const { addToast } = useCartStore();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    inquiryType: 'Patient Care & Consult',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      addToast({
        type: 'success',
        title: 'Message Logged Successfully',
        description: 'Our medical liaison team will respond within 24 hours.',
      });
    }, 700);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-900 text-xs font-bold uppercase tracking-wider">
          <Mail className="w-3.5 h-3.5 text-brand-700" />
          <span>Customer Support & Inquiries</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-brand-950">
          Get in Touch with AARV
        </h1>
        <p className="text-sm text-gray-600">
          Have a question about our formulations, usage directions, or an order? Send us a message or reach out directly.
        </p>
      </div>

      {/* Main Grid: Form & Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Contact Information Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-brand-950 text-white rounded-4xl p-8 space-y-6 border border-brand-900 shadow-xl">
            <h3 className="font-serif text-2xl font-bold text-white">
              Direct Communication Lines
            </h3>

            <div className="space-y-5 text-xs text-brand-200">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-white font-bold text-sm">Dispensary Phone:</strong>
                  <a href="tel:+919876543210" className="hover:text-gold-300">
                    +91 98765 43210
                  </a>
                  <p className="text-[10px] text-brand-400 mt-0.5">Toll-free across India</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-white font-bold text-sm">Email Helpdesk:</strong>
                  <a href="mailto:care@aarvpharmaceutical.com" className="hover:text-gold-300 block">
                    care@aarvpharmaceutical.com
                  </a>
                  <a href="mailto:info@aarvpharmaceutical.com" className="hover:text-gold-300 block">
                    info@aarvpharmaceutical.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-white font-bold text-sm">Clinic & Office Hours:</strong>
                  <p>Monday – Saturday: 9:00 AM – 7:00 PM IST</p>
                  <p className="text-[10px] text-brand-400">Sunday: Closed (Emergency Tele-Care via WhatsApp)</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-brand-900 flex gap-3">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href="tel:+919876543210"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full bg-brand-800 text-gold-300 font-bold text-xs hover:bg-brand-700 transition-colors border border-brand-700"
              >
                <Phone className="w-4 h-4" />
                <span>Call Directly</span>
              </a>
            </div>
          </div>

          {/* Contact Office */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 space-y-4">
            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" />
              <div className="text-xs">
                <strong className="block text-brand-950 font-bold">AARV Pharmaceutical:</strong>
                <p className="text-gray-600 mt-0.5">
                  Ayurvedic & Herbal Formulations, India
                </p>
                <p className="text-brand-800 font-semibold mt-1">
                  Email: care@aarvpharmaceutical.com | Phone: +91 98765 43210
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Inquiry Form */}
        <div className="lg:col-span-7 bg-white rounded-4xl p-8 sm:p-10 border border-herbal-border shadow-card">
          {submitted ? (
            <div className="py-12 text-center space-y-4 animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-brand-950">
                Inquiry Successfully Logged
              </h3>
              <p className="text-xs text-gray-600 max-w-md mx-auto">
                Thank you, <strong>{form.name}</strong>. Your communication has been dispatched to our care desk. A confirmation has been registered for <strong>{form.email}</strong>.
              </p>
              <div className="pt-2">
                <Button variant="primary" size="sm" onClick={() => setSubmitted(false)}>
                  Submit Another Message
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-brand-950 pb-2 border-b border-gray-100">
                Send Us a Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Contact Phone *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="priya@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Inquiry Department</label>
                  <select
                    value={form.inquiryType}
                    onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                    className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
                  >
                    <option>Product Inquiries</option>
                    <option>Order Status & Delivery</option>
                    <option>Usage & Dosage Guidance</option>
                    <option>Wholesale & Distribution</option>
                    <option>General Feedback</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Subject *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Question regarding Paralytic-Go Oil or order delivery"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Your Message *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us your questions, requirements, or inquiry..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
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
                <span>Send Message</span>
              </Button>
            </form>
          )}
        </div>
      </div>

      {/* Google Map Embed Section */}
      <section className="space-y-4">
        <h3 className="font-serif text-2xl font-bold text-brand-950">
          Manufacturing Complex Map
        </h3>
        <div className="rounded-4xl overflow-hidden border border-herbal-border shadow-card aspect-21/9 relative bg-gray-100">
          <iframe
            title="AARV Plant Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109482.02237887375!2d77.03450917028807!3d30.908355208920153!2m3!1f0!2f0!3f0!3m2!1i1024!2i786!4f13.1!3m3!1m2!1s0x390f840000000001%3A0x1!2sSolan%2C%20Himachal%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            className="w-full h-full border-0 absolute inset-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
