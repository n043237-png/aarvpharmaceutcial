import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'brand' | 'gold' | 'outline' | 'surface' | 'success';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'brand',
  children,
  ...props
}) => {
  const variants = {
    brand: 'bg-brand-100 text-brand-900 border border-brand-200',
    gold: 'bg-gold-100 text-gold-900 border border-gold-300 font-semibold',
    outline: 'border border-gray-300 text-gray-700 bg-white',
    surface: 'bg-herbal-surface text-herbal-charcoal border border-herbal-border',
    success: 'bg-emerald-100 text-emerald-900 border border-emerald-300',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide uppercase',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
