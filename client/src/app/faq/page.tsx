'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { FAQ_ITEMS } from '@/lib/companyData';
import { HelpCircle, Search, ChevronDown, PhoneCall, MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);

  const categories = [
    'All',
    'General',
    'Safety',
    'Orders & Shipping',
    'Orders & Support',
  ];

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleAccordion = (id: string) => {
    if (openIds.includes(id)) {
      setOpenIds(openIds.filter((item) => item !== id));
    } else {
      setOpenIds([...openIds, id]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* FAQPage Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ_ITEMS.slice(0, 8).map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-100 text-gold-950 text-xs font-bold uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5 text-gold-700" />
          <span>Knowledge & Answers</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-brand-950">
          FAQ
        </h1>
        <p className="text-sm text-gray-600">
          Some of the most asked questions about ayurvedic products, usage, and orders.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto pt-3">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-6" />
          <input
            type="text"
            placeholder="Search questions (e.g. side effects, effective, nature)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-white border border-gray-200 rounded-full pl-11 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium shadow-subtle"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-5.5 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              selectedCategory === c
                ? 'bg-brand-900 text-white shadow-xs'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Accordion FAQ List */}
      <div className="space-y-3.5">
        {filteredFaqs.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-gray-200 space-y-3">
            <h3 className="font-serif text-lg font-bold text-gray-800">
              No answers match &ldquo;{searchQuery}&rdquo;.
            </h3>
            <p className="text-xs text-gray-500">
              Our clinical helpdesk is available right now on phone and WhatsApp to answer your specific question.
            </p>
            <div className="pt-2">
              <Link href="/contact">
                <Button variant="primary" size="sm">
                  Contact Our Medical Desk
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="bg-white rounded-3xl border border-herbal-border overflow-hidden transition-all shadow-subtle"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif text-sm sm:text-base font-bold text-brand-950 hover:text-brand-800 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] uppercase font-bold text-gold-700 bg-gold-50 px-2 py-0.5 rounded shrink-0">
                      {faq.category}
                    </span>
                    <span>{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gold-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Direct Contact CTA Banner */}
      <div className="bg-brand-950 text-white rounded-4xl p-8 sm:p-12 border border-brand-900 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1.5 text-center md:text-left">
          <h3 className="font-serif text-2xl font-bold text-white">
            Have a Specific Case or Formulation Inquiry?
          </h3>
          <p className="text-xs sm:text-sm text-brand-200">
            Our qualified Ayurvedic medical team responds within 2 hours during clinic business hours.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
          <Link href="/contact" className="w-full sm:w-auto">
            <Button variant="gold" size="md" className="w-full sm:w-auto font-bold shadow-glow">
              <PhoneCall className="w-4 h-4" />
              <span>Contact Medical Team</span>
            </Button>
          </Link>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              variant="outline"
              size="md"
              className="w-full sm:w-auto border-brand-400 text-white hover:bg-brand-800"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Helpline</span>
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
