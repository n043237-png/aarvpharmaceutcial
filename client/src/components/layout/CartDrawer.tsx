'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export const CartDrawer: React.FC = () => {
  const { items, isCartOpen, closeCart, updateQuantity, removeItem, getTotal } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isCartOpen) return null;

  const subtotal = getTotal();
  const freeShippingThreshold = 999;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-brand-950 text-white">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-gold-400" />
              <h2 className="text-lg font-serif font-bold">Your Healing Cart</h2>
              <span className="bg-brand-800 text-gold-300 text-xs px-2.5 py-0.5 rounded-full font-semibold">
                {items.length} items
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-1 rounded-full text-brand-200 hover:text-white hover:bg-brand-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-brand-50/70 p-4 border-b border-brand-100">
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-900 mb-1.5">
              <Truck className="w-4 h-4 text-brand-700" />
              {remainingForFreeShipping > 0 ? (
                <span>
                  Add <strong className="text-brand-950">{formatPrice(remainingForFreeShipping)}</strong> more to get <strong>FREE Express Shipping</strong>!
                </span>
              ) : (
                <span className="text-emerald-700 font-bold">
                  🎉 Congratulations! You have unlocked FREE Express Delivery!
                </span>
              )}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-brand-700 h-2 rounded-full transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-brand-50 flex items-center justify-center text-brand-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-bold text-gray-800">
                  Your Cart is Empty
                </h3>
                <p className="text-sm text-gray-500 max-w-xs">
                  Explore our classical Ayurvedic formulations formulated for targeted chronic relief.
                </p>
                <Button variant="primary" onClick={closeCart}>
                  <Link href="/shop">Explore Formulations</Link>
                </Button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3.5 rounded-2xl bg-herbal-cream/60 border border-herbal-border/60 hover:border-brand-200 transition-all"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-20 rounded-xl bg-white border border-gray-100 flex items-center justify-center p-2 shrink-0">
                    <span className="font-serif font-bold text-brand-900 text-xs text-center line-clamp-2">
                      {item.product.name.replace('AARV ', '')}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-semibold text-brand-950 truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-gray-400 hover:text-red-600 p-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                        {item.product.sku}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-gray-200 rounded-full bg-white px-2 py-0.5 gap-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 text-gray-600 hover:text-brand-800"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-brand-950 w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 text-gray-600 hover:text-brand-800"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold text-brand-950">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Section */}
          {items.length > 0 && (
            <div className="p-5 border-t border-gray-100 bg-white space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-brand-950">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span>{remainingForFreeShipping === 0 ? 'FREE' : '₹70'}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-brand-950 pt-2 border-t border-gray-100">
                  <span>Total Amount</span>
                  <span className="text-brand-800">
                    {formatPrice(subtotal + (remainingForFreeShipping === 0 ? 0 : 70))}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 py-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Secure Local Checkout (Cash on Delivery / UPI)</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <Button
                  variant="outline"
                  onClick={closeCart}
                  className="w-full text-xs font-semibold py-3"
                >
                  Keep Shopping
                </Button>
                <Link href="/checkout" onClick={closeCart} className="w-full">
                  <Button variant="gold" className="w-full text-xs font-bold py-3 shadow-md">
                    <span>Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
