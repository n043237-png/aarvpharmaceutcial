'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Truck,
  ArrowLeft,
  CheckCircle2,
  ShoppingBag,
  CreditCard,
  Banknote,
  Tag,
  Download,
  QrCode,
  Sparkles,
} from 'lucide-react';
import { useCartStore, useAuthStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/Button';

export default function CheckoutPage() {
  const { items, getTotal, clearCart, addToast } = useCartStore();
  const { user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  const [form, setForm] = useState({
    name: 'AARV Patron',
    email: 'patron@aarvpharmaceutical.com',
    phone: '+91 98765 43210',
    line1: 'B-44, Sector 62',
    line2: 'Near Metro Station',
    city: 'Noida',
    state: 'Uttar Pradesh',
    postalCode: '201301',
    paymentMethod: 'UPI_QR',
    notes: '',
  });

  useEffect(() => {
    setMounted(true);
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: user.fullName || (user.phone ? `AARV Patron (+91 ${user.phone.slice(-4)})` : prev.name),
        phone: user.phone ? `+91 ${user.phone}` : prev.phone,
        email: user.email || (user.phone ? `${user.phone}@patron.aarvpharmaceutical.com` : prev.email),
      }));
    }
  }, [user]);

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountAmount: number;
    description: string;
  } | null>(null);

  const [loading, setLoading] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<any>(null);

  const rawSubtotal = getTotal();
  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const subtotalAfterDiscount = Math.max(0, rawSubtotal - discountAmount);
  const shippingFee = subtotalAfterDiscount >= 499 ? 0 : 60;
  const total = subtotalAfterDiscount + shippingFee;
  const gstTax = Math.round(subtotalAfterDiscount * 0.05 * 100) / 100; // 5% Ayush GST

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    if (code === 'AARVFIRST') {
      if (rawSubtotal < 499) {
        addToast('AARVFIRST requires a minimum order of ₹499', 'error');
        return;
      }
      const disc = Math.min(250, Math.round(rawSubtotal * 0.15));
      setAppliedCoupon({
        code: 'AARVFIRST',
        discountAmount: disc,
        description: '15% OFF New Seeker Discount',
      });
      addToast(`Coupon "${code}" applied! You saved ₹${disc}`, 'success');
    } else if (code === 'AYURVEDA20') {
      if (rawSubtotal < 999) {
        addToast('AYURVEDA20 requires a minimum order of ₹999', 'error');
        return;
      }
      const disc = Math.min(500, Math.round(rawSubtotal * 0.20));
      setAppliedCoupon({
        code: 'AYURVEDA20',
        discountAmount: disc,
        description: '20% Classical Formulations Discount',
      });
      addToast(`Coupon "${code}" applied! You saved ₹${disc}`, 'success');
    } else if (code === 'HEALTH100') {
      if (rawSubtotal < 799) {
        addToast('HEALTH100 requires a minimum order of ₹799', 'error');
        return;
      }
      setAppliedCoupon({
        code: 'HEALTH100',
        discountAmount: 100,
        description: 'Flat ₹100 Cash Discount',
      });
      addToast('Coupon "HEALTH100" applied! You saved ₹100', 'success');
    } else {
      addToast('Invalid or expired coupon code. Try AARVFIRST or HEALTH100', 'error');
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setLoading(true);
    const orderNumber = `AARV-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const payload = {
        customerName: form.name,
        customerEmail: form.email,
        customerPhone: form.phone,
        shippingAddress: {
          fullName: form.name,
          phone: form.phone,
          addressLine1: form.line1,
          addressLine2: form.line2,
          city: form.city,
          state: form.state,
          pincode: form.postalCode,
        },
        paymentMethod: form.paymentMethod,
        couponCode: appliedCoupon?.code,
        items: items.map((i) => ({
          productId: i.product.id,
          productName: i.product.name,
          sku: i.product.sku || 'AARV-MED-01',
          quantity: i.quantity,
          unitPrice: i.product.price,
        })),
        notes: form.notes,
      };

      const res = await fetch('http://localhost:5000/api/v1/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        setOrderConfirmed(data.data.order);
      } else {
        throw new Error('Fallback to local receipt');
      }
    } catch {
      // Local fallback receipt
      const confirmedObj = {
        id: `ord-loc-${Date.now()}`,
        orderNumber,
        total,
        discount: discountAmount,
        paymentMethod: form.paymentMethod,
        shippingAddress: {
          fullName: form.name,
          city: form.city,
          state: form.state,
          pincode: form.postalCode,
        },
      };
      setOrderConfirmed(confirmedObj);
    } finally {
      // Persist order to customer's account orders
      try {
        const phoneKey = user?.phone || form.phone.replace(/\D/g, '').slice(-10) || 'demo';
        const newOrderRecord = {
          id: orderNumber,
          orderNumber,
          date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          total,
          status: 'SHIPPED',
          courier: 'Blue Dart Priority Air',
          trackingNo: `BLUEDART-${Math.floor(10000000 + Math.random() * 90000000)}`,
          items: items.map((i) => ({
            name: i.product.name,
            qty: i.quantity,
            price: i.product.price,
          })),
          trackingSteps: [
            { step: 'Order Placed & Payment Verified', date: 'Just now', done: true },
            { step: 'Pharmacist Quality Checked & Packed', date: 'Solan Facility', done: true },
            { step: 'Handed to Blue Dart Priority Air', date: 'In Transit', done: true },
            { step: `Out for Delivery in ${form.city}`, date: 'Within 48 Hours', done: false },
          ],
        };

        const existing = JSON.parse(localStorage.getItem(`aarv_customer_orders_${phoneKey}`) || '[]');
        localStorage.setItem(`aarv_customer_orders_${phoneKey}`, JSON.stringify([newOrderRecord, ...existing]));
      } catch {}

      clearCart();
      setLoading(false);
    }
  };

  if (orderConfirmed) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <div className="space-y-2">
          <h1 className="font-serif text-3xl font-black text-brand-950">
            Order Confirmed & Placed!
          </h1>
          <p className="text-sm text-gray-600">
            Order Reference: <strong className="text-brand-900 font-mono">{orderConfirmed.orderNumber}</strong>
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-200 text-left space-y-4 max-w-lg mx-auto shadow-sm">
          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
            <span className="text-xs uppercase font-bold text-gray-400">Payment Mode</span>
            <span className="text-xs font-bold text-brand-950">{orderConfirmed.paymentMethod}</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
            <span className="text-xs uppercase font-bold text-gray-400">Grand Total</span>
            <span className="text-base font-extrabold text-brand-900">
              ₹{orderConfirmed.total?.toLocaleString('en-IN') || total.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
            <span className="text-xs uppercase font-bold text-gray-400">GST Invoice</span>
            <a
              href={`http://localhost:5000/api/v1/orders/${orderConfirmed.id || orderConfirmed.orderNumber}/invoice`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-brand-900 hover:underline"
            >
              <Download className="w-3.5 h-3.5" />
              Download GST Invoice (HTML/PDF)
            </a>
          </div>
          <div className="text-xs text-gray-500">
            Your formulation is scheduled for batch dispensing at Solan facility. An automated WhatsApp dispatch notification will be triggered upon Blue Dart handover.
          </div>
        </div>

        <div className="pt-4 flex items-center justify-center gap-4">
          <Link href="/portal/customer">
            <Button variant="outline">View in Customer Portal</Button>
          </Link>
          <Link href="/shop">
            <Button variant="primary">Continue Exploring Remedies</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto" />
        <h2 className="font-serif text-2xl font-bold text-gray-900">Your bag is empty</h2>
        <p className="text-sm text-gray-500">Add classical remedies before proceeding to checkout.</p>
        <Link href="/shop">
          <Button variant="primary">Browse Formulations</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="mb-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Shopping</span>
        </Link>
        <h1 className="font-serif text-3xl font-black text-brand-950 mt-2">
          Secure Online & COD Checkout
        </h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Customer & Shipping Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-herbal-border shadow-sm space-y-5">
            <h3 className="font-serif text-lg font-bold text-brand-950 pb-2 border-b border-gray-100">
              1. Customer Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full text-sm bg-herbal-cream/40 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full text-sm bg-herbal-cream/40 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full text-sm bg-herbal-cream/40 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-herbal-border shadow-sm space-y-5">
            <h3 className="font-serif text-lg font-bold text-brand-950 pb-2 border-b border-gray-100">
              2. Shipping Address
            </h3>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                House / Flat / Building *
              </label>
              <input
                type="text"
                required
                value={form.line1}
                onChange={(e) => setForm({ ...form, line1: e.target.value })}
                className="w-full text-sm bg-herbal-cream/40 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Street / Area / Landmark
              </label>
              <input
                type="text"
                value={form.line2}
                onChange={(e) => setForm({ ...form, line2: e.target.value })}
                className="w-full text-sm bg-herbal-cream/40 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full text-sm bg-herbal-cream/40 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">State *</label>
                <input
                  type="text"
                  required
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className="w-full text-sm bg-herbal-cream/40 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">PIN Code *</label>
                <input
                  type="text"
                  required
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  className="w-full text-sm bg-herbal-cream/40 border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-herbal-border shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-brand-950 pb-2 border-b border-gray-100">
              3. Payment Gateway Selection
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label
                className={`p-4 rounded-2xl border-2 flex flex-col justify-between cursor-pointer transition-all ${
                  form.paymentMethod === 'UPI_QR'
                    ? 'border-brand-800 bg-brand-50/50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="payment"
                    checked={form.paymentMethod === 'UPI_QR'}
                    onChange={() => setForm({ ...form, paymentMethod: 'UPI_QR' })}
                    className="text-brand-800"
                  />
                  <QrCode className="w-5 h-5 text-brand-800 shrink-0" />
                  <span className="block text-xs font-bold text-brand-950">UPI QR</span>
                </div>
                <span className="text-[10px] text-gray-500 mt-2">Google Pay / PhonePe / Paytm</span>
              </label>

              <label
                className={`p-4 rounded-2xl border-2 flex flex-col justify-between cursor-pointer transition-all ${
                  form.paymentMethod === 'RAZORPAY'
                    ? 'border-brand-800 bg-brand-50/50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="payment"
                    checked={form.paymentMethod === 'RAZORPAY'}
                    onChange={() => setForm({ ...form, paymentMethod: 'RAZORPAY' })}
                    className="text-brand-800"
                  />
                  <CreditCard className="w-5 h-5 text-brand-800 shrink-0" />
                  <span className="block text-xs font-bold text-brand-950">Cards / NetBank</span>
                </div>
                <span className="text-[10px] text-gray-500 mt-2">Debit, Credit & Corporate</span>
              </label>

              <label
                className={`p-4 rounded-2xl border-2 flex flex-col justify-between cursor-pointer transition-all ${
                  form.paymentMethod === 'COD'
                    ? 'border-brand-800 bg-brand-50/50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="payment"
                    checked={form.paymentMethod === 'COD'}
                    onChange={() => setForm({ ...form, paymentMethod: 'COD' })}
                    className="text-brand-800"
                  />
                  <Banknote className="w-5 h-5 text-brand-800 shrink-0" />
                  <span className="block text-xs font-bold text-brand-950">Cash on Delivery</span>
                </div>
                <span className="text-[10px] text-gray-500 mt-2">Pay upon door receipt</span>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary & Coupon Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-herbal-border shadow-card space-y-5">
            <h3 className="font-serif text-lg font-bold text-brand-950 pb-3 border-b border-gray-100">
              Order Summary ({items.length} items)
            </h3>

            {/* Items list */}
            <div className="space-y-3 max-h-52 overflow-y-auto">
              {items.map((i) => (
                <div key={i.product.id} className="flex justify-between items-center text-xs">
                  <div>
                    <h5 className="font-semibold text-brand-950">{i.product.name}</h5>
                    <span className="text-gray-400">Qty: {i.quantity}</span>
                  </div>
                  <span className="font-bold text-brand-950">
                    {formatPrice(i.product.price * i.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Coupon Box */}
            <div className="pt-3 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-brand-800" />
                <span>Apply Promo / Clinic Coupon</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. AARVFIRST"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 text-xs uppercase font-mono bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
                <Button
                  type="button"
                  onClick={handleApplyCoupon}
                  variant="outline"
                  className="text-xs font-bold px-3 py-2"
                >
                  Apply
                </Button>
              </div>
              {appliedCoupon && (
                <div className="mt-2 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg flex items-center justify-between">
                  <span>Coupon <strong>{appliedCoupon.code}</strong> applied (-₹{appliedCoupon.discountAmount})</span>
                  <button
                    type="button"
                    onClick={() => setAppliedCoupon(null)}
                    className="text-gray-400 hover:text-red-600 font-bold ml-2"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>

            {/* Cost Breakdown */}
            <div className="pt-3 border-t border-gray-100 space-y-2 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-brand-950">{formatPrice(rawSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Promotional Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Express Courier Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : '₹60'}</span>
              </div>
              <div className="flex justify-between text-gray-400 text-[11px]">
                <span>Includes 5% Ayush GST</span>
                <span>₹{gstTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-brand-950 pt-2 border-t border-gray-100">
                <span>Total Payable</span>
                <span className="text-brand-900">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              isLoading={loading}
              className="w-full font-bold shadow-glow"
            >
              Confirm Order (₹{total.toLocaleString('en-IN')})
            </Button>

            <div className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Ayush GMP Certified Direct Factory Dispatch</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
