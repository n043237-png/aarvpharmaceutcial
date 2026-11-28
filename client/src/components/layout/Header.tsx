'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  Phone,
  User,
  ShieldCheck,
} from 'lucide-react';
import { useCartStore, useAuthStore } from '@/lib/store';
import { BrandLogo } from '@/components/ui/BrandLogo';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  const { getCount, openCart, openSearch } = useCartStore();
  const { user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  const patronLabel = user?.fullName
    ? user.fullName
    : user?.phone
    ? `AARV Patron (${user.phone.slice(-4)})`
    : 'AARV Patron';

  const patronInitials = user?.fullName
    ? user.fullName
        .split(' ')
        .filter(Boolean)
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'AP';

  const navLinks = [
    { id: 'home', label: 'Home', href: '/#home', pagePath: '/' },
    { id: 'features', label: 'Features', href: '/#features', pagePath: '/features' },
    { id: 'about', label: 'About', href: '/about', pagePath: '/about' },
    { id: 'products', label: 'Products', href: '/shop', pagePath: '/shop' },
    { id: 'faq', label: 'FAQ', href: '/#faq', pagePath: '/faq' },
    { id: 'contact', label: 'Contact', href: '/contact', pagePath: '/contact' },
  ];

  useEffect(() => {
    setMounted(true);
    const sectionIds = ['home', 'features', 'about', 'products', 'faq', 'contact'];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (pathname === '/') {
        if (window.scrollY < 120) {
          setActiveSection('home');
          return;
        }

        const scrollPos = window.scrollY + 220;
        for (let i = sectionIds.length - 1; i >= 0; i--) {
          const el = document.getElementById(sectionIds[i]);
          if (el && el.offsetTop <= scrollPos) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.replace('#', '');
      if (sectionIds.includes(hash)) {
        setActiveSection(hash);
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            const yOffset = -75;
            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 150);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleScroll);
    };
  }, [pathname]);

  const totalCount = mounted ? getCount() : 0;
  const isDarkHeader = false; // Always clean, high-contrast white header across all views

  const isLinkActive = (item: (typeof navLinks)[0]) => {
    if (pathname === '/') {
      return activeSection === item.id;
    }
    if (item.id === 'about' && pathname === '/about') return true;
    if (item.id === 'products' && (pathname.startsWith('/shop') || pathname.startsWith('/product'))) return true;
    if (item.id === 'faq' && pathname === '/faq') return true;
    if (item.id === 'contact' && pathname === '/contact') return true;
    if (item.id === 'home' && pathname === '/') return true;
    return false;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: (typeof navLinks)[0]) => {
    if (pathname === '/') {
      // If clicking home or features or about or products on the homepage, scroll smoothly
      const targetId = item.id;
      const el = document.getElementById(targetId);
      if (el) {
        e.preventDefault();
        const yOffset = -75;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
        setActiveSection(targetId);
        window.history.pushState(null, '', `#${targetId}`);
        setIsMobileMenuOpen(false);
      } else if (targetId === 'home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveSection('home');
        window.history.pushState(null, '', '/');
        setIsMobileMenuOpen(false);
      }
    }
  };

  return (
    <header
      className="sticky top-0 z-40 transition-all duration-300 bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-200/90 text-brand-950"
    >
      <div className="max-w-[1540px] mx-auto px-3 sm:px-5 lg:px-6 xl:px-8">
        <div className="flex items-center justify-between h-20 sm:h-22">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-xl focus:outline-none transition-colors ${
                isDarkHeader ? 'text-white hover:bg-white/10' : 'text-brand-950 hover:bg-brand-50'
              }`}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Clean Official Aarv Brand Logo with Classical Tagline */}
          <div className="flex items-center -ml-1 sm:-ml-2 lg:-ml-4 xl:-ml-6">
            <BrandLogo
              size="lg"
              variant={isDarkHeader ? 'light' : 'dark'}
              showSubtitle={true}
              subtitle="Ayurveda"
            />
          </div>

          {/* Desktop Navigation with Smooth Scrollspy */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`text-xs uppercase tracking-widest font-semibold transition-all relative py-1.5 ${
                    active
                      ? isDarkHeader
                        ? 'text-gold-300 font-bold'
                        : 'text-brand-950 font-black'
                      : isDarkHeader
                      ? 'text-white/75 hover:text-gold-300'
                      : 'text-gray-700 hover:text-brand-800'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      className={`absolute -bottom-1 left-0 right-0 h-0.5 rounded-full transition-all duration-300 ${
                        isDarkHeader
                          ? 'bg-gradient-to-r from-gold-400 to-amber-300 shadow-[0_0_10px_rgba(234,179,8,0.9)]'
                          : 'bg-gradient-to-r from-emerald-600 via-brand-700 to-gold-500 shadow-xs'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Quick Call */}
            <a
              href="tel:+919876543210"
              className={`hidden md:flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all border ${
                isDarkHeader
                  ? 'bg-white/[0.07] hover:bg-white/[0.14] text-gold-300 border-gold-400/30 hover:border-gold-400/60 shadow-xs'
                  : 'bg-brand-50 hover:bg-brand-100 text-brand-900 border-brand-200/60'
              }`}
              title="Customer Helpline: +91 98765 43210"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <Phone className={`w-3.5 h-3.5 ${isDarkHeader ? 'text-gold-400' : 'text-brand-700'}`} />
              <span>Helpline: +91 98765 43210</span>
            </a>

            {/* Search Trigger */}
            <button
              onClick={openSearch}
              className={`p-2.5 rounded-full transition-colors ${
                isDarkHeader
                  ? 'text-white/85 hover:text-gold-300 hover:bg-white/10'
                  : 'text-brand-950 hover:bg-brand-50 hover:text-brand-800'
              }`}
              aria-label="Search remedies"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Admin / Customer Portal / Login Button */}
            <Link
              href={
                mounted && user
                  ? user.role === 'ADMIN'
                    ? '/dashboard/admin'
                    : '/portal/customer'
                  : '/auth/login'
              }
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                isDarkHeader
                  ? 'bg-gold-500/15 hover:bg-gold-500/25 text-gold-300 border-gold-400/40 hover:border-gold-300'
                  : 'bg-brand-50 hover:bg-gold-50 text-brand-900 border-brand-200/80 hover:border-gold-400'
              }`}
              title={mounted && user ? `Signed in as ${user.fullName || (user as any).phone || user.email}` : 'Sign in / Account'}
            >
              {mounted && user?.role === 'ADMIN' ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden sm:inline">Admin</span>
                </>
              ) : mounted && user ? (
                <>
                  <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[9px] font-bold tracking-tight shrink-0">
                    {patronInitials}
                  </span>
                  <span className="hidden sm:inline max-w-[130px] truncate">{patronLabel}</span>
                </>
              ) : (
                <>
                  <User className={`w-3.5 h-3.5 ${isDarkHeader ? 'text-gold-300' : 'text-brand-700'}`} />
                  <span className="hidden sm:inline">Sign In</span>
                </>
              )}
            </Link>

            {/* Cart Trigger with Floating Count */}
            <button
              onClick={openCart}
              className={`relative p-2.5 rounded-full transition-all active:scale-95 shadow-sm border ${
                isDarkHeader
                  ? 'bg-gradient-to-r from-gold-500 to-amber-400 text-brand-950 hover:from-gold-400 hover:to-amber-300 border-gold-300/60 shadow-[0_0_20px_rgba(234,179,8,0.4)]'
                  : 'bg-brand-900 text-white hover:bg-brand-800 border-brand-700/60'
              }`}
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className={`w-5 h-5 ${isDarkHeader ? 'text-brand-950' : 'text-gold-400'}`} />
              {totalCount > 0 && (
                <span className={`absolute -top-1 -right-1 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 shadow-sm ${
                  isDarkHeader
                    ? 'bg-emerald-600 text-white border-brand-950'
                    : 'bg-gold-500 text-brand-950 border-white'
                }`}>
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-brand-950 text-white border-b border-brand-900 px-5 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-3">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`block text-base font-semibold py-2 px-3 rounded-xl transition-colors ${
                    active
                      ? 'bg-brand-900 text-gold-300 font-bold border-l-4 border-gold-400'
                      : 'text-neutral-300 hover:bg-brand-900/60 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-3 border-t border-brand-900 space-y-2">
              <Link
                href={
                  mounted && user
                    ? user.role === 'ADMIN'
                      ? '/dashboard/admin'
                      : '/portal/customer'
                    : '/auth/login'
                }
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gold-500 text-brand-950 font-bold text-sm shadow-xs hover:bg-gold-400 transition-colors"
              >
                {mounted && user?.role === 'ADMIN' ? (
                  <>
                    <ShieldCheck className="w-4 h-4 text-brand-950" />
                    <span>Admin Dashboard</span>
                  </>
                ) : mounted && user ? (
                  <>
                    <span className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[10px] font-bold">
                      {patronInitials}
                    </span>
                    <span>{patronLabel}</span>
                  </>
                ) : (
                  <>
                    <User className="w-4 h-4 text-brand-950" />
                    <span>Sign In to Account</span>
                  </>
                )}
              </Link>
              <a
                href="tel:+919876543210"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-900 text-white font-semibold text-sm shadow-xs border border-brand-800"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>Call Us: +91 98765 43210</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
