'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Next.js Client Error Caught:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-20 space-y-6">
      <div className="w-16 h-16 rounded-3xl bg-rose-100 text-rose-700 flex items-center justify-center shadow-md">
        <ShieldAlert className="w-8 h-8" />
      </div>

      <div className="space-y-2 max-w-md">
        <div className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full inline-block border border-rose-200">
          Temporary Exception
        </div>
        <h1 className="font-serif text-3xl font-extrabold text-brand-950">
          Something went wrong
        </h1>
        <p className="text-xs text-neutral-600 leading-relaxed">
          An unexpected interface or data synchronization error occurred. Our self-healing offline store remains safe on your local system.
        </p>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Button variant="primary" onClick={() => reset()} className="flex items-center gap-2">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Try Again</span>
        </Button>

        <Link href="/">
          <Button variant="outline" className="flex items-center gap-2">
            <Home className="w-3.5 h-3.5" />
            <span>Return Home</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
