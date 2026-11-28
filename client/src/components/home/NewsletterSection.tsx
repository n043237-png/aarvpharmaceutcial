'use client';

import React, { useState } from 'react';
import { Mail, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail('');
    }, 600);
  };

  return (
    <section className="py-20 bg-brand-950 text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-800 text-gold-300 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span>Ayurvedic Wellness Journal</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
          Receive Clinical Protocols & Seasonal Health Guides
        </h2>

        <p className="text-xs sm:text-sm text-brand-200 max-w-xl mx-auto leading-relaxed">
          Join 25,000+ conscious individuals who receive our monthly Ayurvedic dietetic guidelines, research updates on adaptogens, and exclusive formulation announcements.
        </p>

        {subscribed ? (
          <div className="p-4 bg-emerald-900/60 rounded-2xl border border-emerald-500/50 text-emerald-300 text-xs font-bold inline-flex items-center gap-2 animate-in zoom-in-95">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Thank you! You are subscribed to the AARV Ayurvedic Journal.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs text-brand-950 bg-white rounded-full pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-400 font-medium"
              />
            </div>
            <Button
              type="submit"
              variant="gold"
              size="md"
              isLoading={loading}
              className="rounded-full shadow-glow font-bold text-xs shrink-0"
            >
              Subscribe Free
            </Button>
          </form>
        )}

        <div className="flex items-center justify-center gap-2 text-[11px] text-brand-300 pt-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Zero spam. Unsubscribe at any time with one click.</span>
        </div>
      </div>
    </section>
  );
};
