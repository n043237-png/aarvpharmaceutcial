'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Edit2,
  Building2,
  Shield,
  LogOut,
  User,
  ShoppingBag,
} from 'lucide-react';
import { useAuthStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
  const router = useRouter();
  const { user, setAuth, logout } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  // Phone OTP Flow State
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Global State
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Countdown timer for OTP resend
  useEffect(() => {
    let interval: any;
    if (otpSent && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [otpSent, resendTimer]);

  // 1. Send OTP Handler
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const clean = phone.replace(/\D/g, '').slice(-10);
    if (clean.length !== 10) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/v1/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: clean }),
      });
      const data = await res.json();

      if (data.success) {
        setOtpSent(true);
        setResendTimer(30);
        setCanResend(false);
        setSuccessMsg(`OTP sent to +91 ${clean}. (Demo Code: 123456)`);
      } else {
        // Fallback local simulation if backend unavailable
        setOtpSent(true);
        setResendTimer(30);
        setCanResend(false);
        setSuccessMsg(`OTP sent to +91 ${clean}. (Demo Code: 123456)`);
      }
    } catch {
      // Offline fallback simulation
      setOtpSent(true);
      setResendTimer(30);
      setCanResend(false);
      setSuccessMsg(`OTP sent to +91 ${clean}. (Demo Code: 123456)`);
    } finally {
      setLoading(false);
    }
  };

  // 2. Verify OTP Handler
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (!otp.trim()) {
      setError('Please enter the 6-digit verification code.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/v1/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, otp: otp.trim() }),
      });
      const data = await res.json();

      if (data.success) {
        setAuth(data.data.user, data.data.tokens.accessToken);
        router.push('/portal/customer');
      } else {
        // Fallback verification for demo OTP 123456
        if (otp.trim() === '123456') {
          setAuth(
            {
              id: `cust-${cleanPhone}`,
              fullName: `AARV Patron (+91 ${cleanPhone.slice(-4)})`,
              email: `${cleanPhone}@patron.aarvpharmaceutical.com`,
              phone: cleanPhone,
              role: 'CUSTOMER',
            },
            'local_offline_customer_token'
          );
          router.push('/portal/customer');
        } else {
          setError(data.message || 'Invalid OTP code. Please enter 123456.');
        }
      }
    } catch {
      // Offline fallback verification
      if (otp.trim() === '123456') {
        setAuth(
          {
            id: `cust-${cleanPhone}`,
            fullName: `AARV Patron (+91 ${cleanPhone.slice(-4)})`,
            email: `${cleanPhone}@patron.aarvpharmaceutical.com`,
            phone: cleanPhone,
            role: 'CUSTOMER',
          },
          'local_offline_customer_token'
        );
        router.push('/portal/customer');
      } else {
        setError('Server offline. Use default demo code: 123456');
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle Logout from active session view
  const handleSignOut = () => {
    logout();
    setOtpSent(false);
    setOtp('');
    setPhone('');
    setError('');
    setSuccessMsg('Signed out safely. You can now log in with another account.');
  };

  // ==========================================
  // VIEW A: USER IS ALREADY LOGGED IN
  // ==========================================
  if (mounted && user) {
    const displayName = user.fullName || (user.phone ? `AARV Patron (+91 ${user.phone.slice(-4)})` : 'Valued Patron');
    const displayPhone = user.phone ? `+91 ${user.phone}` : (user.email || 'Registered User');
    const isAdmin = user.role === 'ADMIN';

    return (
      <div className="max-w-md mx-auto px-4 py-16 sm:py-24">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-herbal-border shadow-card text-center space-y-6">
          {/* Avatar & Status */}
          <div className="relative inline-block mx-auto">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold border-2 ${
              isAdmin
                ? 'bg-amber-100 border-gold-400 text-brand-950'
                : 'bg-emerald-100 border-emerald-400 text-emerald-800'
            }`}>
              {isAdmin ? <ShieldCheck className="w-10 h-10 text-brand-900" /> : <User className="w-10 h-10 text-emerald-700" />}
            </div>
            <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white text-[10px]">
              ✓
            </span>
          </div>

          <div>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 ${
              isAdmin
                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
            }`}>
              {isAdmin ? 'Master Administrator' : 'Ayurvedic Patron'}
            </span>
            <h1 className="font-serif text-2xl font-black text-brand-950">
              You are Already Signed In
            </h1>
            <p className="text-sm font-semibold text-gray-700 mt-1">{displayName}</p>
            <p className="text-xs text-gray-500">{displayPhone}</p>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-2">
            {isAdmin ? (
              <Link href="/dashboard/admin" className="block">
                <Button className="w-full bg-brand-950 hover:bg-gold-500 hover:text-brand-950 text-gold-300 font-bold py-3 shadow-md">
                  Open Master Admin Console →
                </Button>
              </Link>
            ) : (
              <Link href="/portal/customer" className="block">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 shadow-md">
                  Go to Customer Account Portal →
                </Button>
              </Link>
            )}

            <Link href="/shop" className="block">
              <Button variant="secondary" className="w-full border-gray-200 text-gray-700 hover:bg-gray-50 text-xs py-2.5">
                <ShoppingBag className="w-4 h-4 mr-1.5" />
                Browse Ayurvedic Formulations
              </Button>
            </Link>

            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 font-semibold pt-3 hover:underline"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out / Switch to Another Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW B: CUSTOMER LOGIN (MOBILE OTP)
  // ==========================================
  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-20">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-herbal-border shadow-card space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-brand-950 text-gold-400 flex items-center justify-center mx-auto shadow-md">
            <Sparkles className="w-6 h-6 text-gold-400" />
          </div>
          <h1 className="font-serif text-2xl font-black text-brand-950">
            Sign In to AARV
          </h1>
          <p className="text-xs text-gray-500 max-w-xs mx-auto">
            Experience authentic Ayurvedic wellness, track orders, and access personal doctor prescriptions.
          </p>
        </div>

        {error && (
          <div className="p-3 text-xs bg-red-50 text-red-600 rounded-xl border border-red-200 animate-fade-in">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="p-3 text-xs bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200 animate-fade-in flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Customer Mobile OTP Flow */}
        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Enter Mobile Number
              </label>
              <div className="flex rounded-2xl border border-gray-300 focus-within:border-gold-500 focus-within:ring-2 focus-within:ring-gold-500/20 overflow-hidden transition-all bg-white shadow-sm">
                <div className="flex items-center px-3.5 bg-neutral-100 border-r border-gray-300 text-xs font-bold text-gray-700 gap-1.5 shrink-0">
                  <span className="text-[10px] text-gray-400">IN</span>
                  <span>+91</span>
                </div>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 10-digit mobile"
                  required
                  className="w-full px-4 py-3 text-sm focus:outline-none tracking-wide text-gray-900 placeholder:text-gray-400"
                />
              </div>
              <p className="text-[11px] text-gray-400 mt-2">
                An OTP will be sent to your mobile for passwordless sign in
              </p>
            </div>

            <Button
              type="submit"
              disabled={loading || phone.length < 10}
              className="w-full bg-gold-500 hover:bg-gold-600 text-brand-950 font-bold py-3 text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Get Verification Code</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>

            {/* Quick Demo Help Badge */}
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
              <p className="text-[11px] text-emerald-800">
                ✨ <strong>Demo Quick Access:</strong> Enter any 10-digit mobile (e.g. <span className="font-mono font-bold">9876543210</span>) & code <span className="font-mono font-bold">123456</span>
              </p>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="text-center p-3 rounded-2xl bg-amber-50/70 border border-amber-200/60">
              <p className="text-xs text-gray-600">Verification code sent to</p>
              <div className="flex items-center justify-center gap-2 mt-0.5">
                <p className="text-sm font-bold text-brand-950">+91 {phone}</p>
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="text-xs text-gold-600 hover:text-gold-700 underline font-semibold flex items-center gap-0.5"
                >
                  <Edit2 className="w-3 h-3" /> Edit
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 text-center">
                Enter 6-Digit OTP Code
              </label>
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="• • • • • •"
                required
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 text-center text-xl font-mono tracking-[0.5em] focus:outline-none text-gray-900"
                autoFocus
              />
            </div>

            <Button
              type="submit"
              disabled={loading || otp.length < 6}
              className="w-full bg-brand-950 hover:bg-gold-500 hover:text-brand-950 text-gold-300 font-bold py-3 text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Verify & Access Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>

            <div className="text-center text-xs text-gray-500">
              {resendTimer > 0 ? (
                <span>Resend OTP in <strong>{resendTimer}s</strong></span>
              ) : (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="text-gold-600 font-bold hover:underline"
                >
                  Resend OTP Now
                </button>
              )}
            </div>
          </form>
        )}

        {/* Customer Trust Badges */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-center gap-6 text-[11px] text-gray-500">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>100% Ayurvedic Care</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-gold-600" />
            <span>Secure 256-bit Session</span>
          </div>
        </div>

        {/* Guest Link */}
        <div className="text-center">
          <Link
            href="/shop"
            className="text-xs text-gray-400 hover:text-gray-700 transition-colors"
          >
            Continue browsing as Guest →
          </Link>
        </div>

        {/* Dedicated Admin / Staff Access Gateway */}
        <div className="pt-4 border-t border-dashed border-gray-200 text-center">
          <div className="p-3 rounded-2xl bg-neutral-50 border border-neutral-200">
            <p className="text-[11px] text-gray-500 font-medium mb-1.5">
              Are you an AARV Staff Member, Doctor or Warehouse Admin?
            </p>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-950 hover:bg-gold-500 hover:text-brand-950 text-gold-300 text-xs font-bold transition-all shadow-sm"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>AARV Enterprise Staff & Admin Portal →</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
