import React from 'react';

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-pulse">
      {/* Top Banner Skeleton */}
      <div className="h-48 rounded-3xl bg-neutral-200/70" />

      {/* Grid Skeletons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="h-72 rounded-3xl bg-neutral-200/60 p-4 space-y-4">
            <div className="h-40 rounded-2xl bg-neutral-300/50" />
            <div className="h-4 w-3/4 rounded bg-neutral-300/60" />
            <div className="h-4 w-1/2 rounded bg-neutral-300/40" />
          </div>
        ))}
      </div>
    </div>
  );
}
