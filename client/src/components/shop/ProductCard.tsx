'use client';

import React from 'react';
import Link from 'next/link';
import { Star, ShoppingBag, ShieldCheck, Check, Eye } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
}

export const ProductVisual: React.FC<{ product: Product }> = ({ product }) => {
  const slug = product.slug.toLowerCase();

  // 1. BRAWNY - Real product photo
  if (slug.includes('brawny')) {
    return (
      <div className="w-32 sm:w-36 h-40 flex items-center justify-center relative transition-transform duration-300 group-hover:scale-105">
        <img
          src="/images/products/brawny.png"
          alt={product.name}
          className="max-h-full max-w-full object-contain mix-blend-multiply"
        />
      </div>
    );
  }

  // 2. LAURIC - Vibrant royal blue container with cyan splash
  if (slug.includes('lauric')) {
    return (
      <div className="w-28 sm:w-32 h-36 flex flex-col items-center justify-end relative transition-transform duration-300 group-hover:scale-105">
        {/* Cap */}
        <div className="w-22 h-4 bg-gradient-to-r from-blue-800 via-blue-600 to-blue-900 rounded-t-md shadow-sm border-b border-blue-950" />
        {/* Body */}
        <div className="w-24 h-28 bg-gradient-to-b from-blue-700 via-blue-800 to-blue-950 rounded-b-xl shadow-lg border border-blue-600 p-2 flex flex-col justify-between text-center relative overflow-hidden text-white">
          <div className="flex items-center justify-between px-1">
            <span className="text-[8px] font-serif font-black text-cyan-300 italic">Aarv</span>
            <span className="text-[7px] text-blue-200 font-mono">500g</span>
          </div>
          <div>
            <span className="block font-black text-xl text-white tracking-widest leading-none drop-shadow-[0_2px_6px_rgba(6,182,212,0.9)]">
              LAURIC
            </span>
            <div className="mt-1 text-[6.5px] text-cyan-200 font-semibold leading-tight">
              • Reduces Uric Acid<br />
              • Lowers Backache
            </div>
          </div>
          <span className="text-[6.5px] text-cyan-300 font-bold uppercase tracking-wider">Ayurvedic Powder</span>
        </div>
      </div>
    );
  }

  // 3. CYCLOCIZ - Sleek black jar with green leaf graphic & red script
  if (slug.includes('cyclociz')) {
    return (
      <div className="w-28 sm:w-32 h-36 flex flex-col items-center justify-end relative transition-transform duration-300 group-hover:scale-105">
        {/* Cap */}
        <div className="w-22 h-4 bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-900 rounded-t-md shadow-sm border-b border-black" />
        {/* Body */}
        <div className="w-24 h-28 bg-gradient-to-b from-neutral-900 via-neutral-950 to-black rounded-b-xl shadow-lg border border-neutral-800 p-2 flex flex-col justify-between text-center relative overflow-hidden text-white">
          <div className="flex items-center justify-between px-1">
            <span className="text-[8px] font-serif font-black text-emerald-400 italic">Aarv</span>
            <span className="text-[7px] text-gray-400 font-mono">400g</span>
          </div>
          <div className="relative z-10">
            <span className="block font-black text-base text-white tracking-wider leading-none">
              CYCLOCIZ
            </span>
            <span className="block text-[8px] font-serif italic text-rose-400 font-bold leading-tight">
              Powder
            </span>
          </div>
          {/* Green leaf swoosh */}
          <div className="absolute -bottom-3 -left-3 w-14 h-14 bg-gradient-to-tr from-emerald-600 to-emerald-400 rounded-full opacity-40 blur-xs" />
          <span className="text-[6.5px] text-emerald-300 font-semibold relative z-10">Herbal Cycle Care</span>
        </div>
      </div>
    );
  }

  // 4. PARALYTIC-GO - Amber medicated oil bottle with gold cap
  if (slug.includes('paralytic')) {
    return (
      <div className="w-24 sm:w-28 h-36 flex flex-col items-center justify-end relative transition-transform duration-300 group-hover:scale-105">
        {/* Cap */}
        <div className="w-9 h-4 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 rounded-t-sm shadow-xs border border-amber-600" />
        {/* Bottle Neck */}
        <div className="w-6 h-3 bg-gradient-to-r from-amber-800 to-amber-900" />
        {/* Bottle Body */}
        <div className="w-20 h-25 bg-gradient-to-b from-amber-800 via-amber-900 to-neutral-950 rounded-b-xl shadow-lg border border-amber-700/60 p-2 flex flex-col justify-between text-center relative overflow-hidden text-white">
          <span className="text-[8px] font-serif font-black text-gold-300 italic">AARV</span>
          <div>
            <span className="block font-black text-[11px] text-gold-300 tracking-wider leading-tight">
              PARALYTIC-GO
            </span>
            <span className="block text-[7px] text-amber-200 font-semibold uppercase">Medicated Oil</span>
          </div>
          <span className="text-[6.5px] text-gold-400 font-mono">120 ml</span>
        </div>
      </div>
    );
  }

  // Default Jar for other formulations (Pileflix, Lysick, Ashwagandha, etc.)
  return (
    <div className="w-28 sm:w-32 h-36 flex flex-col items-center justify-end relative transition-transform duration-300 group-hover:scale-105">
      <div className="w-20 h-4 bg-gradient-to-r from-brand-800 via-brand-700 to-brand-900 rounded-t-md shadow-xs border-b border-brand-950" />
      <div className="w-22 h-28 bg-gradient-to-b from-brand-900 via-brand-950 to-neutral-950 rounded-b-xl shadow-lg border border-brand-700 p-2 flex flex-col justify-between text-center relative overflow-hidden text-white">
        <span className="text-[8px] font-serif font-black text-gold-400 italic">Aarv</span>
        <div>
          <span className="block font-black text-xs text-white uppercase tracking-wider leading-tight line-clamp-2">
            {product.name.replace('AARV ', '')}
          </span>
          <span className="block text-[7px] text-brand-200 mt-0.5">Ayurvedic Formula</span>
        </div>
        <span className="text-[6.5px] text-gold-400 font-semibold">100% Herbal</span>
      </div>
    </div>
  );
};

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem, items, openQuickView } = useCartStore();
  const cartItem = items.find((i) => i.product.id === product.id);
  const inCart = Boolean(cartItem);

  return (
    <div className="group bg-white rounded-3xl border border-herbal-border/70 overflow-hidden shadow-card hover:shadow-floating hover:border-brand-400 transition-all duration-300 flex flex-col justify-between relative">
      <div>
        {/* Top Image & Badge Container */}
        <div className="relative aspect-4/3 bg-gradient-to-b from-gray-50/80 to-white p-5 flex items-center justify-center overflow-hidden">
          {/* Bestseller Badge */}
          <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
            {product.isBestSeller && (
              <span className="bg-brand-900 text-gold-400 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                ★ Featured
              </span>
            )}
          </div>

          {/* Quick View Button */}
          <div className="absolute top-3.5 right-3.5 z-10 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => openQuickView(product)}
              className="p-2 rounded-full bg-white/95 text-brand-950 hover:bg-brand-900 hover:text-white shadow-sm border border-gray-100 transition-colors"
              title="Quick View Details"
              aria-label={`Quick view ${product.name}`}
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Product Jar Artwork */}
          <Link href={`/product/${product.slug}`} className="w-full h-full flex items-center justify-center pt-2">
            <ProductVisual product={product} />
          </Link>

          {/* Herbal Badge */}
          <div className="absolute bottom-2.5 right-3.5 flex items-center gap-1 text-[10px] font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Ayurvedic</span>
          </div>
        </div>

        {/* Content Info */}
        <div className="p-5 space-y-2.5">
          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-bold text-gray-800">{product.rating}</span>
            <span className="text-xs text-gray-400">({product.reviewsCount} reviews)</span>
          </div>

          {/* Title */}
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-base sm:text-lg font-bold text-brand-950 group-hover:text-brand-700 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Brief */}
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {product.brief}
          </p>

          {/* Key Ingredient Highlight */}
          {product.keyIngredients && product.keyIngredients.length > 0 && (
            <div className="pt-0.5 flex flex-wrap gap-1">
              {product.keyIngredients.slice(0, 2).map((ing) => (
                <span
                  key={ing.name}
                  className="text-[10px] font-medium bg-brand-50 text-brand-800 px-2 py-0.5 rounded-md"
                >
                  {ing.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Pricing & Add To Cart Button */}
      <div className="p-5 pt-0">
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-brand-950">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xs text-gray-400 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-gray-400 block">Inclusive of all taxes</span>
          </div>

          <Button
            size="sm"
            variant={inCart ? 'secondary' : 'primary'}
            onClick={() => addItem(product, 1)}
            className="rounded-full shadow-xs"
          >
            {inCart ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added ({cartItem?.quantity})</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Bag</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
