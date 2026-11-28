'use client';

import React from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';

export const ComparisonBar: React.FC = () => {
  const { compareList, removeFromCompare, clearCompare, openCompare } = useCartStore();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-6 inset-x-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-40 bg-brand-950 text-white rounded-3xl p-3.5 sm:px-6 shadow-floating border border-brand-800 flex items-center gap-4 sm:gap-6 animate-in slide-in-from-bottom-5">
      <div className="flex items-center gap-2">
        <SlidersHorizontal className="w-4 h-4 text-gold-400" />
        <span className="text-xs font-bold text-white">
          Compare ({compareList.length}/4)
        </span>
      </div>

      <div className="hidden sm:flex items-center gap-2">
        {compareList.map((product) => (
          <div
            key={product.id}
            className="flex items-center gap-1.5 bg-brand-900 border border-brand-800 px-2.5 py-1 rounded-full text-[11px]"
          >
            <span className="truncate max-w-[120px] text-brand-100">{product.name}</span>
            <button
              onClick={() => removeFromCompare(product.id)}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Button size="sm" variant="gold" onClick={openCompare} className="text-xs">
          View Comparison
        </Button>
        <button
          onClick={clearCompare}
          className="text-xs text-brand-300 hover:text-white underline font-medium"
        >
          Clear
        </button>
      </div>
    </div>
  );
};
