'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, ArrowUpRight, Flame, Sparkles } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { CLIENT_PRODUCTS, CLIENT_CONCERNS } from '@/lib/mockClientData';
import { formatPrice } from '@/lib/utils';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch } = useCartStore();
  const [query, setQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isSearchOpen) return null;

  const filteredProducts = query.trim()
    ? CLIENT_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.brief.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20 flex justify-center items-start">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-950/60 backdrop-blur-sm transition-opacity"
        onClick={closeSearch}
      />

      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-herbal-border animate-in zoom-in-95 duration-200">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center gap-3 bg-herbal-cream/40">
          <Search className="w-6 h-6 text-brand-700 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search remedies, herbs (e.g. Paralytic, Pileflix, Lauric, Ashwagandha)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-base sm:text-lg bg-transparent text-brand-950 placeholder-gray-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={closeSearch}
            className="text-xs uppercase font-semibold text-gray-500 hover:text-brand-950 px-2 py-1 bg-white border border-gray-200 rounded-lg"
          >
            ESC
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
          {/* Trending Pills */}
          {!query && (
            <div className="space-y-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-gray-400 flex items-center gap-1.5 mb-2.5">
                  <Flame className="w-3.5 h-3.5 text-gold-500" /> Trending Health Concerns
                </span>
                <div className="flex flex-wrap gap-2">
                  {CLIENT_CONCERNS.map((c) => (
                    <Link
                      key={c.id}
                      href={`/concern/${c.slug}`}
                      onClick={closeSearch}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-50 text-brand-800 border border-brand-200 hover:bg-brand-100 transition-colors"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-gray-400 flex items-center gap-1.5 mb-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-gold-500" /> Frequent Classical Searches
                </span>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {['Paralytic-Go Oil', 'Pileflix Powder', 'Lauric Gout Care', 'Ashwagandha Supreme'].map(
                    (term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="text-left p-2 rounded-xl hover:bg-gray-50 text-gray-700 flex items-center justify-between"
                      >
                        <span>{term}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Search Results */}
          {query && (
            <div className="space-y-3">
              <span className="text-xs font-semibold text-gray-500">
                Found {filteredProducts.length} matching remedies
              </span>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-sm">
                  No matching Ayurvedic formulations found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredProducts.map((p) => (
                    <Link
                      key={p.id}
                      href={`/product/${p.slug}`}
                      onClick={closeSearch}
                      className="flex items-center justify-between p-3 rounded-2xl hover:bg-brand-50/70 border border-transparent hover:border-brand-200 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-serif text-brand-800 font-bold text-xs p-1 text-center">
                          AARV
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-brand-950 group-hover:text-brand-800">
                            {p.name}
                          </h4>
                          <p className="text-xs text-gray-500 line-clamp-1">{p.brief}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-brand-900">
                          {formatPrice(p.price)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
