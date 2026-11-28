'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  Lock,
  Mail,
  ArrowRight,
  Building2,
  AlertTriangle,
  Sparkles,
  Users,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/lib/store';

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, setAuth, logout } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  const [email, setEmail] = useState('admin@aarvpharmaceutical.com');
  const [password, setPassword] = useState('aarv_admin_pass');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle Admin Login
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data.success) {
        setAuth(data.data.user, data.data.tokens.accessToken);
        setSuccessMsg('Authentication verified. Redirecting to Admin Console...');
        setTimeout(() => {
          router.push('/dashboard/admin');
        }, 600);
      } else {
        // Fallback demo credentials
        if (email === 'admin@aarvpharmaceutical.com' && password === 'aarv_admin_pass') {
          setAuth(
            {
              id: 'admin-fallback-master',
              fullName: 'AARV Master Administrator',
              email: 'admin@aarvpharmaceutical.com',
              role: 'ADMIN',
            },
            'local_offline_admin_token'
          );
          setSuccessMsg('Master Admin credentials verified. Opening console...');
          setTimeout(() => {
            router.push('/dashboard/admin');
          }, 600);
        } else {
          setError(data.message || 'Invalid staff email or password. Please try again.');
        }
      }
    } catch {
      // Offline fallback
      if (email === 'admin@aarvpharmaceutical.com' && password === 'aarv_admin_pass') {
        setAuth(
          {
            id: 'admin-fallback-master',
            fullName: 'AARV Master Administrator',
            email: 'admin@aarvpharmaceutical.com',
            role: 'ADMIN',
          },
          'local_offline_admin_token'
        );
        setSuccessMsg('Master Admin credentials verified (Local Mode). Opening console...');
        setTimeout(() => {
          router.push('/dashboard/admin');
        }, 600);
      } else {
        setError('Connection error or invalid credentials. Use admin@aarvpharmaceutical.com / aarv_admin_pass');
      }
    } finally {
      setLoading(false);
    }
  };

  // If already logged in as ADMIN
  if (mounted && user?.role === 'ADMIN') {
    return (
      <div className="min-h-[85vh] bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950 flex items-center justify-center py-12 px-4 sm:px-6">
        <div className="max-w-md w-full bg-brand-900/90 border border-gold-400/30 rounded-2xl p-8 text-center shadow-2xl backdrop-blur-md">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center mx-auto mb-4 text-emerald-400">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            Active Staff Session
          </span>
          <h2 className="text-2xl font-serif font-bold text-white mt-3">Already Authenticated</h2>
          <p className="text-gold-200/80 text-sm mt-1">
            Signed in as <strong className="text-white">{user.fullName || user.email}</strong>
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <Link href="/dashboard/admin">
              <Button className="w-full bg-gold-500 hover:bg-gold-600 text-brand-950 font-bold py-3 shadow-lg">
                Enter Admin Console →
              </Button>
            </Link>
            <button
              onClick={() => {
                logout();
                setSuccessMsg('');
              }}
              className="text-xs text-red-300 hover:text-red-200 underline pt-2"
            >
              Sign out from staff session
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950 flex items-center justify-center py-12 px-4 sm:px-6">
      <div className="max-w-md w-full">
        {/* Admin Card */}
        <div className="bg-brand-900/90 border border-gold-400/30 rounded-2xl p-8 shadow-2xl backdrop-blur-md">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-gold-500/20 text-brand-950">
              <ShieldCheck className="w-9 h-9" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-xs font-semibold mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>AARV ENTERPRISE STAFF PORTAL</span>
            </div>
            <h1 className="text-2xl font-serif font-bold text-white">Administrator Sign In</h1>
            <p className="text-gold-200/70 text-xs mt-1">
              Authorized access for Doctors, Warehouse Operations, and System Admins.
            </p>
          </div>

          {/* Warning / Boundary notice */}
          <div className="mb-6 p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span>Restricted enterprise system. If you are an Ayurvedic customer, please use the </span>
              <Link href="/auth/login" className="text-gold-300 font-bold underline hover:text-white">
                Customer Mobile Login →
              </Link>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-900/40 border border-red-500/50 text-red-200 text-xs">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-900/40 border border-emerald-500/50 text-emerald-200 text-xs">
              {successMsg}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gold-200/90 mb-1.5">Official Staff Email</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="admin@aarvpharmaceutical.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-brand-950/70 border border-gold-400/30 text-white placeholder-gold-200/40 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
                />
                <Mail className="w-4 h-4 text-gold-400 absolute left-3.5 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-200/90 mb-1.5">Master Security Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-brand-950/70 border border-gold-400/30 text-white placeholder-gold-200/40 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
                />
                <Lock className="w-4 h-4 text-gold-400 absolute left-3.5 top-3" />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gold-500 hover:bg-gold-600 text-brand-950 font-bold py-2.5 mt-2 transition-all shadow-md"
            >
              {loading ? 'Authenticating Staff...' : 'Authorize & Enter Console →'}
            </Button>
          </form>

          {/* 1-Click Demo Fill */}
          <div className="mt-5 pt-4 border-t border-brand-800 text-center">
            <button
              type="button"
              onClick={() => {
                setEmail('admin@aarvpharmaceutical.com');
                setPassword('aarv_admin_pass');
              }}
              className="text-xs text-gold-300 hover:text-gold-200 underline inline-flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Auto-fill Master Admin Demo Credentials
            </button>
          </div>

          {/* Return link */}
          <div className="mt-6 text-center">
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to Customer Store Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
