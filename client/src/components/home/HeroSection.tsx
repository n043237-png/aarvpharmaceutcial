'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Star,
  ShieldCheck,
  Leaf,
  Award,
  BookOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProductVisual3D } from './ProductVisual3D';

// Ambient floating particles
const PARTICLES = [
  { id: 1, top: '15%', left: '12%', size: 3, delay: 0, duration: 8 },
  { id: 2, top: '28%', left: '85%', size: 4, delay: 1.5, duration: 9 },
  { id: 3, top: '45%', left: '8%', size: 2.5, delay: 2.2, duration: 7 },
  { id: 4, top: '65%', left: '92%', size: 3.5, delay: 0.8, duration: 8.5 },
  { id: 5, top: '78%', left: '18%', size: 3, delay: 3, duration: 10 },
  { id: 6, top: '82%', left: '80%', size: 2, delay: 1, duration: 7.5 },
  { id: 7, top: '22%', left: '48%', size: 3, delay: 2.5, duration: 9.5 },
  { id: 8, top: '55%', left: '52%', size: 2.5, delay: 0.4, duration: 8.2 },
  { id: 9, top: '38%', left: '25%', size: 3, delay: 3.2, duration: 11 },
  { id: 10, top: '70%', left: '72%', size: 2.5, delay: 1.8, duration: 9 },
];

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#051C14] via-[#092B20] to-[#041610] text-white pt-12 pb-0 lg:pt-20"
    >
      {/* =========================================================================
          PREMIUM BACKGROUND LAYER (5-10% Opacity Subtle Elements)
          ========================================================================= */}
      
      {/* 1. Volumetric Blurred Glowing Orbs (Soft Ambient Bokeh) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.12)_0%,rgba(16,185,129,0.08)_50%,transparent_75%)] blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 -left-28 w-[500px] h-[500px] bg-emerald-500/[0.08] rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 -right-28 w-[550px] h-[550px] bg-amber-500/[0.09] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[600px] h-[350px] bg-emerald-600/[0.06] rounded-full blur-[110px] pointer-events-none" />

      {/* 2. Molecular Phytochemical Line Art (Left Flank) */}
      <div className="absolute top-16 left-6 sm:left-12 w-64 h-64 opacity-[0.07] pointer-events-none select-none text-emerald-300">
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1">
          {/* Hexagonal active rings */}
          <polygon points="50,20 80,35 80,70 50,85 20,70 20,35" />
          <line x1="80" y1="35" x2="120" y2="20" />
          <polygon points="120,20 150,35 150,70 120,85 90,70 90,35" />
          <line x1="80" y1="70" x2="110" y2="110" />
          <polygon points="110,110 140,125 140,160 110,175 80,160 80,125" />
          <line x1="50" y1="85" x2="50" y2="125" />
          <line x1="140" y1="125" x2="175" y2="110" />
          <circle cx="175" cy="110" r="3" fill="currentColor" />
          <circle cx="50" cy="20" r="3" fill="currentColor" />
          <circle cx="120" cy="20" r="3" fill="currentColor" />
          <circle cx="110" cy="175" r="3" fill="currentColor" />
          <circle cx="20" cy="70" r="2.5" fill="currentColor" />
          <circle cx="150" cy="70" r="2.5" fill="currentColor" />
        </svg>
      </div>

      {/* 3. Molecular Line Art (Right Flank) */}
      <div className="absolute top-36 right-6 sm:right-16 w-72 h-72 opacity-[0.06] pointer-events-none select-none text-gold-300">
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.9">
          <polygon points="100,30 135,50 135,90 100,110 65,90 65,50" />
          <line x1="135" y1="50" x2="170" y2="30" />
          <circle cx="170" cy="30" r="3" fill="currentColor" />
          <line x1="100" y1="110" x2="100" y2="150" />
          <polygon points="100,150 130,165 130,195 100,210 70,195 70,165" />
          <line x1="65" y1="90" x2="30" y2="110" />
          <circle cx="30" cy="110" r="2.5" fill="currentColor" />
          <line x1="65" y1="50" x2="35" y2="35" />
          <circle cx="35" cy="35" r="2.5" fill="currentColor" />
          <circle cx="100" cy="30" r="3" fill="currentColor" />
        </svg>
      </div>

      {/* 4. Botanical Leaf Branch Watermark (Left Edge) */}
      <div className="absolute -left-12 bottom-12 w-80 h-96 opacity-[0.07] pointer-events-none select-none text-emerald-400">
        <svg viewBox="0 0 240 320" fill="none" stroke="currentColor" strokeWidth="1.2">
          {/* Main Stem */}
          <path d="M20 310 C60 250 100 180 140 30" strokeLinecap="round" />
          {/* Leaf Pairs */}
          <path d="M70 230 C120 220 150 190 160 170 C140 180 100 190 70 230 Z" fill="currentColor" fillOpacity="0.3" />
          <path d="M50 260 C10 240 5 190 0 170 C15 190 40 220 50 260 Z" fill="currentColor" fillOpacity="0.25" />
          <path d="M95 180 C150 170 180 130 190 100 C165 120 125 140 95 180 Z" fill="currentColor" fillOpacity="0.3" />
          <path d="M75 195 C40 170 30 120 35 90 C45 125 65 160 75 195 Z" fill="currentColor" fillOpacity="0.25" />
          <path d="M120 115 C170 95 190 55 195 25 C175 45 145 75 120 115 Z" fill="currentColor" fillOpacity="0.35" />
          <path d="M140 30 C150 15 165 5 175 0 C165 15 155 25 140 30 Z" fill="currentColor" fillOpacity="0.4" />
        </svg>
      </div>

      {/* 5. Botanical Leaf Watermark (Right Edge) */}
      <div className="absolute -right-10 top-16 w-80 h-96 opacity-[0.065] pointer-events-none select-none text-gold-400">
        <svg viewBox="0 0 240 320" fill="none" stroke="currentColor" strokeWidth="1.2" transform="scale(-1, 1) translate(-240, 0)">
          <path d="M20 310 C60 250 100 180 140 30" strokeLinecap="round" />
          <path d="M70 230 C120 220 150 190 160 170 C140 180 100 190 70 230 Z" fill="currentColor" fillOpacity="0.3" />
          <path d="M95 180 C150 170 180 130 190 100 C165 120 125 140 95 180 Z" fill="currentColor" fillOpacity="0.3" />
          <path d="M120 115 C170 95 190 55 195 25 C175 45 145 75 120 115 Z" fill="currentColor" fillOpacity="0.35" />
        </svg>
      </div>

      {/* 6. Animated Herbal / Mortar Sacred Breathing Watermark (Center) */}
      <motion.div
        animate={{
          scale: [1, 1.04, 1],
          opacity: [0.035, 0.065, 0.035],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute left-1/2 -translate-x-1/2 top-14 w-[650px] h-[650px] pointer-events-none select-none text-emerald-400"
      >
        <svg viewBox="0 0 200 200" fill="currentColor">
          <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="75" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 3" />
          <path
            d="M100 8 C120 58 185 80 192 100 C140 120 120 185 100 192 C80 140 15 120 8 100 C60 80 80 15 100 8 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="100" cy="100" r="10" fill="currentColor" opacity="0.4" />
        </svg>
      </motion.div>

      {/* 7. Soft Floating Particles (Gentle Herbal Prana Embers) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: 0, opacity: 0.15 }}
            animate={{
              y: [-15, 15, -15],
              opacity: [0.15, 0.45, 0.15],
              scale: [1, 1.25, 1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            className="rounded-full bg-gradient-to-r from-gold-300 to-emerald-300 shadow-[0_0_8px_rgba(234,179,8,0.6)]"
          />
        ))}
      </div>

      {/* 8. Subtle Dot Matrix Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#15803D_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.14] pointer-events-none" />

      {/* =========================================================================
          MAIN EDITORIAL CONTENT & 3D PRODUCT SHOWCASE STAGE
          ========================================================================= */}
      <div className="max-w-[1540px] mx-auto px-4 sm:px-8 lg:px-10 xl:px-14 relative z-10 my-auto w-full py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* LEFT COLUMN: Editorial & Information (lg:col-span-7) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 text-left space-y-6 sm:space-y-7"
          >
            {/* Tagline Pill with Golden Pulse */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-950/90 to-brand-900/90 border border-gold-400/40 text-gold-300 text-xs font-semibold shadow-[0_0_20px_rgba(234,179,8,0.2)] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" />
              <span className="font-bold tracking-widest uppercase text-[11px]">
                AARV AYURVEDA • AN ENVISION OF DREAMS
              </span>
            </div>

            {/* Majestic Hero Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-[1.08] text-white">
              Understanding the{' '}
              <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-gold-100 via-amber-300 to-gold-400 drop-shadow-md font-serif italic font-normal">
                Remedial Powers of Nature
              </span>
            </h1>

            {/* Official Brand Mission Narrative */}
            <p className="text-sm sm:text-base lg:text-lg text-emerald-100/90 leading-relaxed font-normal max-w-2xl">
              AARV Ayurveda strongly believes in creating value for our people, society, and our esteemed customers, with compassion running into its essence. All formulations are handmade from pure extracts of herbs, fruits, seeds, roots, flowers, and natural botanicals.
            </p>

            {/* 4 Balanced Glassmorphic Trust Badges in 2x2 Grid */}
            <div className="grid grid-cols-2 gap-3 pt-1 text-xs text-brand-100 max-w-xl">
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-emerald-400/40 transition-colors shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Leaf className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white block">0% Sulphates</span>
                  <span className="text-[10px] text-emerald-200/70">Pure natural extracts</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-gold-400/40 transition-colors shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white block">100% Handcrafted</span>
                  <span className="text-[10px] text-gold-200/70">Classical tradition</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-emerald-400/40 transition-colors shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white block">Root-Cause Care</span>
                  <span className="text-[10px] text-emerald-200/70">Tri-Dosha balance</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-gold-400/40 transition-colors shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white block">Schedule T</span>
                  <span className="text-[10px] text-gold-200/70">WHO-GMP standard</span>
                </div>
              </div>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link href="/shop" className="w-full sm:w-auto">
                <Button
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto font-bold shadow-[0_0_30px_rgba(234,179,8,0.35)] hover:shadow-[0_0_45px_rgba(234,179,8,0.5)] transition-all duration-300 text-sm tracking-wide px-7 py-3"
                >
                  <span>Explore Classical Products</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>

              <Link href="/about" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-white/25 text-white hover:bg-white/10 backdrop-blur-md text-sm font-semibold gap-2 py-3 px-6"
                >
                  <BookOpen className="w-4 h-4 text-gold-300" />
                  <span>Our Philosophy</span>
                </Button>
              </Link>
            </div>

            {/* Verified Customer Trust Banner */}
            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-emerald-200/90">
              <div className="flex items-center gap-1 text-amber-400 bg-black/30 px-3 py-1 rounded-full border border-white/10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
                <span className="font-extrabold text-white ml-1.5">4.9 / 5.0</span>
              </div>
              <span className="text-emerald-100/80 font-medium">
                • Trusted by 15,000+ Patrons Across India
              </span>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 3D Visual Product Project (lg:col-span-5) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 w-full flex justify-center lg:justify-end"
          >
            <ProductVisual3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
