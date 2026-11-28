'use client';

import React from 'react';
import Link from 'next/link';
import { X, Check, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export const ComparisonModal: React.FC = () => {
  const { compareList, isCompareOpen, closeCompare, removeFromCompare, clearCompare, addItem } =
    useCartStore();

  if (!isCompareOpen || compareList.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex justify-center items-center">
      <div
        className="fixed inset-0 bg-brand-950/75 backdrop-blur-sm transition-opacity"
        onClick={closeCompare}
      />

      <div className="relative bg-white rounded-4xl shadow-2xl max-w-5xl w-full overflow-hidden border border-herbal-border animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-brand-950 text-white">
          <div>
            <h3 className="font-serif text-xl font-bold">
              Formulation Comparison ({compareList.length} items)
            </h3>
            <p className="text-xs text-brand-300">
              Evaluate pharmacological specifications, active herbs, and dosages side-by-side.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={clearCompare}
              className="text-xs text-gold-400 hover:underline font-semibold"
            >
              Clear All
            </button>
            <button
              onClick={closeCompare}
              className="p-1.5 rounded-full text-brand-200 hover:text-white hover:bg-brand-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="flex-1 overflow-x-auto p-6">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-3 w-40 font-bold text-gray-500 uppercase tracking-wider">
                  Specification
                </th>
                {compareList.map((product) => (
                  <th key={product.id} className="p-3 w-64 align-top">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={closeCompare}
                          className="font-serif text-sm font-bold text-brand-950 hover:underline line-clamp-2"
                        >
                          {product.name}
                        </Link>
                        <button
                          onClick={() => removeFromCompare(product.id)}
                          className="text-gray-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-base font-extrabold text-brand-900">
                        {formatPrice(product.price)}
                      </div>
                      <Button
                        size="sm"
                        variant="gold"
                        onClick={() => addItem(product, 1)}
                        className="w-full text-xs"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add To Bag</span>
                      </Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Dosage Form</td>
                {compareList.map((p) => (
                  <td key={p.id} className="p-3 text-gray-800 font-medium">
                    {p.specifications?.dosageForm || 'Classical Herbal Formula'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Net Quantity</td>
                {compareList.map((p) => (
                  <td key={p.id} className="p-3 text-gray-800">
                    {p.specifications?.netQuantity || 'Standard Pack'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Primary Indications</td>
                {compareList.map((p) => (
                  <td key={p.id} className="p-3 text-gray-700 leading-relaxed">
                    {p.brief}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Key Active Botanicals</td>
                {compareList.map((p) => (
                  <td key={p.id} className="p-3 text-gray-700">
                    <ul className="space-y-1">
                      {p.keyIngredients?.slice(0, 3).map((ing) => (
                        <li key={ing.name} className="flex items-center gap-1.5 text-[11px]">
                          <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span>
                            <strong>{ing.name}</strong> ({ing.botanical})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Dosage Protocol</td>
                {compareList.map((p) => (
                  <td key={p.id} className="p-3 text-gray-800">
                    {p.dosage || 'Refer to package leaflet'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">AYUSH & Heavy Metal</td>
                {compareList.map((p) => (
                  <td key={p.id} className="p-3">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold text-[10px]">
                      100% Certified Safe
                    </span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
