'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, Star, ShieldCheck, CheckCircle2, ShoppingBag, Plus, Minus, ArrowRight, Eye } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, closeQuickView, addItem } = useCartStore();
  const [quantity, setQuantity] = useState(1);

  if (!quickViewProduct) return null;

  const handleAddToCart = () => {
    addItem(quickViewProduct, quantity);
    closeQuickView();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-12 flex justify-center items-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm transition-opacity"
        onClick={closeQuickView}
      />

      <div className="relative bg-white rounded-4xl shadow-2xl max-w-3xl w-full overflow-hidden border border-herbal-border animate-in zoom-in-95 duration-200">
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image & Silhouette */}
          <div className="bg-gradient-to-br from-herbal-cream to-brand-50 p-8 flex flex-col items-center justify-center relative">
            <div className="w-40 h-40 rounded-3xl bg-gradient-to-tr from-brand-950 to-brand-800 text-white flex flex-col items-center justify-center p-4 text-center shadow-lg">
              <span className="font-serif font-black text-3xl text-gold-300">AARV</span>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-100 mt-1 line-clamp-1">
                {quickViewProduct.name.replace('AARV ', '')}
              </span>
              <span className="text-[10px] text-gold-400 font-mono mt-1">
                {quickViewProduct.sku}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>AYUSH Classical Schedule T Certified</span>
            </div>
          </div>

          {/* Details */}
          <div className="p-6 sm:p-8 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-amber-500 text-xs">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-bold text-gray-800">{quickViewProduct.rating}</span>
                <span className="text-gray-400">({quickViewProduct.reviewsCount} reviews)</span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-black text-brand-950">
                {quickViewProduct.name}
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                {quickViewProduct.brief}
              </p>

              {quickViewProduct.dosage && (
                <div className="p-2.5 rounded-xl bg-brand-50 text-[11px] text-brand-950 border border-brand-200/60">
                  <strong>Dosage:</strong> {quickViewProduct.dosage}
                </div>
              )}

              {/* Botanical Active Matrix */}
              {quickViewProduct.keyIngredients && quickViewProduct.keyIngredients.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                    Botanical Composition (From Pharmacopeia):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {quickViewProduct.keyIngredients.map((ing) => (
                      <span
                        key={ing.name}
                        className="text-[11px] px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200/60 font-medium"
                      >
                        <strong>{ing.name}</strong> <span className="italic opacity-80">({ing.botanical})</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Pricing */}
              <div className="flex items-baseline gap-2 pt-1">
                <span className="text-2xl font-black text-brand-950">
                  {formatPrice(quickViewProduct.price)}
                </span>
                {quickViewProduct.compareAtPrice && (
                  <span className="text-xs text-gray-400 line-through">
                    {formatPrice(quickViewProduct.compareAtPrice)}
                  </span>
                )}
                {quickViewProduct.discountPercent && (
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {quickViewProduct.discountPercent}% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-300 rounded-full px-2.5 py-1 gap-2 bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 text-gray-600 hover:text-brand-950"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-bold text-brand-950 w-5 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 text-gray-600 hover:text-brand-950"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <Button
                  variant="gold"
                  size="md"
                  onClick={handleAddToCart}
                  className="flex-1 text-xs font-bold"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add To Bag</span>
                </Button>
              </div>

              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                className="inline-flex items-center justify-center gap-1.5 w-full text-xs font-bold text-brand-800 hover:text-brand-950 py-1"
              >
                <span>View Complete Clinical Monographs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
