'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Leaf, Truck, PhoneCall, Sparkles } from 'lucide-react';

const ANNOUNCEMENTS = [
  {
    icon: Truck,
    text: "Free Express Delivery on orders above ₹999 across India",
    highlight: "Order Online",
    href: "/shop"
  },
  {
    icon: Leaf,
    text: "Authentic Herbal & Ayurvedic Preparations crafted with care",
    highlight: "Explore Remedies",
    href: "/shop"
  },
  {
    icon: PhoneCall,
    text: "Direct customer assistance & order inquiries",
    highlight: "+91 98765 43210",
    href: "/contact"
  }
];

export const AnnouncementBar: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = ANNOUNCEMENTS[index];
  const Icon = current.icon;

  return (
    <div className="bg-brand-950 text-brand-100 text-xs py-2 px-4 border-b border-brand-900/60 transition-colors duration-500">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden md:flex items-center gap-2 text-gold-400 font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AARV Pharmaceutical</span>
        </div>

        <div className="flex-1 flex items-center justify-center gap-2 text-center overflow-hidden">
          <Icon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
          <span className="truncate">{current.text}</span>
          <Link
            href={current.href}
            className="text-gold-400 font-bold hover:underline shrink-0 ml-1"
          >
            {current.highlight} &rarr;
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-2 text-brand-300 text-xs">
          <a href="mailto:care@aarvpharmaceutical.com" className="hover:text-white transition-colors">
            care@aarvpharmaceutical.com
          </a>
        </div>
      </div>
    </div>
  );
};
