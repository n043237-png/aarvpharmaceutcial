'use client';

import React from 'react';
import Link from 'next/link';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'dark' | 'light';
  showSubtitle?: boolean;
  subtitle?: string;
  href?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'dark',
  showSubtitle = false,
  subtitle = 'Ayurveda',
  href = '/',
}) => {
  const isLight = variant === 'light';

  // Explicit pixel heights so it NEVER blows up regardless of Tailwind build
  const heightPx = {
    sm: 36,
    md: 46,
    lg: 56,
    xl: 68,
  }[size];

  const content = (
    <div className={`inline-flex items-center gap-3.5 group select-none transition-all duration-300 ${className}`}>
      {/* Authentic Original Aarv Mortar-Leaf-Emblem with crisp framing */}
      <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        {/* Subtle luminous halo for dark mode */}
        {isLight && (
          <div className="absolute inset-0 bg-white/10 rounded-full blur-md -z-10" />
        )}

        {/* High-Resolution Cropped Official Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/aarv-official-logo.png"
          alt="Aarv Ayurveda"
          style={{ height: `${heightPx}px`, width: 'auto' }}
          className={`object-contain max-h-[${heightPx}px] drop-shadow-[0_2px_4px_rgba(21,128,61,0.15)] ${
            isLight ? 'brightness-110 drop-shadow-[0_2px_8px_rgba(255,255,255,0.25)]' : ''
          }`}
        />
      </div>

      {/* Optional Subtitle (only if explicitly enabled) */}
      {showSubtitle && (
        <div className="hidden sm:flex flex-col justify-center pl-3 border-l border-emerald-600/35">
          <span
            className={`font-sans font-black uppercase ${
              size === 'lg' || size === 'xl' ? 'text-[11.5px]' : 'text-[10px]'
            } tracking-[0.22em] ${
              isLight ? 'text-gold-400' : 'text-emerald-800'
            } leading-none`}
          >
            {subtitle}
          </span>
          <span
            className={`${
              size === 'lg' || size === 'xl' ? 'text-[9px]' : 'text-[8px]'
            } uppercase font-bold tracking-wider ${
              isLight ? 'text-emerald-300/85' : 'text-gray-400'
            } mt-1 leading-none`}
          >
            An Envision of Dreams
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center">
        {content}
      </Link>
    );
  }

  return content;
};
