'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Sparkles,
  Award,
  ShieldCheck,
  Leaf,
  ShoppingBag,
  Star,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useCartStore } from '@/lib/store';

export const ProductVisual3D: React.FC = () => {
  const { addItem, openCart } = useCartStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth mouse tilt tracking for tactile 3D depth
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), springConfig);
  const glareX = useTransform(mouseX, [-0.5, 0.5], ['15%', '85%']);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ['15%', '85%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const handleQuickAdd = () => {
    addItem({
      id: 'prod-brawny',
      name: 'AARV Brawny',
      slug: 'aarv-brawny',
      sku: 'AARV-BRAWNY-500',
      brief: 'Classical Ayurvedic strength, vigor, and neuromuscular stamina formula.',
      description: 'AARV Brawny brings together traditional Ayurvedic herbs including Safed Musli, Kaunch Beej, Gokshura, and purified Shilajit. Formulated to replenish vitality and support everyday stamina.',
      price: 999,
      compareAtPrice: 1399,
      stock: 45,
      ayushCertified: true,
      gmpCertified: true,
      isBestSeller: true,
      isFeatured: true,
      rating: 4.9,
      reviewsCount: 165,
      images: ['/images/aarv-product-hero.jpg'],
      benefits: [
        'Contains Safed Musli, Kaunch Beej, and Purified Shilajit',
        'Traditional Shastriya formulation for vitality & muscle stamina',
        '100% heavy metal free and AYUSH certified',
      ],
    });
    openCart();
  };

  return (
    <div className="relative w-full max-w-[620px] select-none mx-auto lg:ml-auto lg:mr-0">
      {/* 3D Visual Stage with Tactile Parallax Depth */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="relative perspective-[1400px] w-full"
      >
        <motion.div
          style={{
            rotateX: rotateX,
            rotateY: rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full rounded-[2.5rem] bg-gradient-to-b from-[#1a382b]/80 via-[#0d2319]/90 to-[#06140e]/95 p-3 sm:p-4 border border-gold-400/30 shadow-[0_30px_90px_rgba(0,0,0,0.8),0_0_50px_rgba(234,179,8,0.12)] backdrop-blur-xl overflow-hidden group"
        >
          {/* Subtle Golden Sunbeam Glare that glides with mouse */}
          <motion.div
            style={{
              background: `radial-gradient(circle 380px at ${glareX} ${glareY}, rgba(254, 240, 138, 0.12), transparent 70%)`,
            }}
            className="absolute inset-0 pointer-events-none z-30"
          />

          {/* Authentic Studio Photograph Stage (Clean & Uninterrupted) */}
          <div
            className="relative w-full aspect-[4/3.6] sm:aspect-[4/3.4] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10"
            style={{ transform: 'translateZ(20px)' }}
          >
            {/* Real Studio Image */}
            <Image
              src="/images/aarv-product-hero.jpg"
              alt="AARV Brawny Classical Ayurvedic Formulation with Natural Shilajit and Safed Musli"
              fill
              priority
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 620px"
            />

            {/* Soft Ambient Vignette for seamless bottom transition */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
          </div>

          {/* Bottom Luxury Product Details & Purchasing Ribbon */}
          <div
            className="p-3 sm:p-4 space-y-3 relative z-30"
            style={{ transform: 'translateZ(30px)' }}
          >
            {/* Title & Authentic Ayurvedic Badges */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif font-black text-xl sm:text-2xl text-white tracking-tight">
                    AARV Brawny
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-300 border border-gold-400/40">
                    Bestseller
                  </span>
                </div>
                <p className="text-xs text-emerald-200/90 font-medium pt-0.5">
                  Classical Safed Musli, Kaunch Beej & Purified Himalayan Shilajit
                </p>
              </div>

              {/* Price & Discount */}
              <div className="flex items-baseline gap-2 sm:text-right">
                <span className="font-serif text-2xl font-black text-white">₹999</span>
                <span className="text-xs text-neutral-400 line-through">₹1,399</span>
                <span className="text-[10px] font-extrabold text-emerald-400 px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-500/40">
                  28% OFF
                </span>
              </div>
            </div>

            {/* Key Ingredient Chips */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-300">
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/[0.06] border border-white/10">
                <Leaf className="w-3 h-3 text-emerald-400" />
                <span>Safed Musli 35%</span>
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/[0.06] border border-white/10">
                <Sparkles className="w-3 h-3 text-gold-400" />
                <span>Shuddha Shilajit 30%</span>
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/[0.06] border border-white/10">
                <Award className="w-3 h-3 text-amber-400" />
                <span>Ashwagandha & Kaunch</span>
              </span>
              <span className="flex items-center gap-1 text-gold-300 ml-auto font-bold text-xs">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>4.9 (165 reviews)</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-1">
              <Link
                href="/product/aarv-brawny"
                className="flex-1 py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all border border-white/15 hover:border-gold-400/40"
              >
                <span>View Full Formulation</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
              </Link>

              <button
                onClick={handleQuickAdd}
                className="flex-1 py-3 px-5 rounded-2xl bg-gradient-to-r from-gold-500 via-amber-400 to-gold-500 hover:from-gold-400 hover:to-amber-300 text-brand-950 font-black text-xs flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(234,179,8,0.4)] hover:shadow-[0_0_35px_rgba(234,179,8,0.6)] transition-all cursor-pointer active:scale-95"
              >
                <ShoppingBag className="w-4 h-4 text-brand-950" />
                <span>Add to Bag • ₹999</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Natural Ambient Note */}
      <div className="text-center pt-3 text-[11px] text-emerald-200/70 flex items-center justify-center gap-2">
        <Leaf className="w-3.5 h-3.5 text-emerald-400" />
        <span>Authentic Himalayan Rasayana • Hand-prepared following classical Ayurveda</span>
      </div>
    </div>
  );
};
