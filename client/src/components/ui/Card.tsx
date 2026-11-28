import React from 'react';
import { cn } from '@/lib/utils';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        'bg-white rounded-3xl border border-herbal-border/60 shadow-card overflow-hidden transition-all duration-300 hover:shadow-floating hover:border-brand-300/60',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
