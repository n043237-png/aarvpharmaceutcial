'use client';

import React from 'react';
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { useCartStore } from '@/lib/store';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast, isCartOpen } = useCartStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className={`fixed z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none transition-all duration-300 ${
        isCartOpen
          ? 'top-4 left-4 right-4 sm:left-8 sm:bottom-8 sm:top-auto sm:right-auto'
          : 'bottom-6 left-6 sm:bottom-8 sm:left-8'
      }`}
    >
      {toasts.map((t) => {
        const icons = {
          success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
          error: <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />,
          warning: <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />,
          info: <Info className="w-5 h-5 text-blue-600 shrink-0" />,
        };

        const borders = {
          success: 'border-emerald-200 bg-white/95',
          error: 'border-red-200 bg-white/95',
          warning: 'border-amber-200 bg-white/95',
          info: 'border-blue-200 bg-white/95',
        };

        return (
          <div
            key={t.id}
            className={`pointer-events-auto p-4 rounded-2xl border shadow-floating flex items-start gap-3 backdrop-blur-md animate-in slide-in-from-bottom-5 duration-300 ${borders[t.type]}`}
          >
            {icons[t.type]}
            <div className="flex-1 min-w-0">
              <h5 className="text-xs font-bold text-brand-950">{t.title}</h5>
              {t.description && (
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{t.description}</p>
              )}
            </div>
            <button
              onClick={() => removeToast(t.id)}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
