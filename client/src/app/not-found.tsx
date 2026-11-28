import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20 space-y-4">
      <div className="w-16 h-16 rounded-3xl bg-brand-100 text-brand-900 flex items-center justify-center font-serif font-black text-2xl">
        404
      </div>
      <h1 className="font-serif text-3xl font-extrabold text-brand-950">
        Remedy Not Found
      </h1>
      <p className="text-sm text-gray-600 max-w-md">
        The formulation or page you are looking for does not exist or may have been relocated.
      </p>
      <div className="pt-2">
        <Link href="/shop">
          <Button variant="primary">Return to All Remedies</Button>
        </Link>
      </div>
    </div>
  );
}
