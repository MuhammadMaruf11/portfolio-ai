'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ArrowRight, Menu, X, Terminal, FileDown } from 'lucide-react';
import { SiteSettings } from '@/lib/cms/types';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { useTheme, useIsMounted } from '@/components/theme/ThemeProvider';

const NAV_LINKS = [
  { href: '/work', label: 'Work', fullLabel: 'Selected Work' },
  { href: '/about', label: 'About', fullLabel: 'About & Philosophy' },
  { href: '/experience', label: 'Experience', fullLabel: 'Work Experience' },
  { href: '/resume', label: 'Resume', fullLabel: 'Resume / CV' },
  { href: '/contact', label: 'Contact', fullLabel: 'Contact' },
];

interface NavbarProps {
  initialSettings?: SiteSettings | null;
}

export function Navbar({ initialSettings }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [settings, setSettings] = useState<SiteSettings | null>(initialSettings || null);
  const { resolvedTheme } = useTheme();
  const mounted = useIsMounted();

  const isDark = mounted ? resolvedTheme === 'dark' : true;
  const activeLogoUrl = isDark
    ? (settings?.darkLogoUrl || settings?.logoUrl || '/logo-dark.svg')
    : (settings?.lightLogoUrl || settings?.logoUrl || '/logo-light.svg');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync settings client-side if updated in CMS
  useEffect(() => {
    if (!initialSettings) {
      fetch('/api/cms/settings')
        .then((res) => res.json())
        .then((data) => setSettings(data))
        .catch(() => {});
    }
  }, [initialSettings]);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  // Don't render public navbar on admin pages
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/90 backdrop-blur-md border-b border-border text-foreground py-3 shadow-xs'
          : 'bg-background/80 backdrop-blur-sm border-b border-border/70 text-foreground py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Identity / Dynamic Image Logo from CMS */}
        <Link
          href="/"
          id="nav-logo"
          className="group flex items-center gap-2 text-foreground tracking-tight font-semibold shrink-0"
        >
          <div className="relative h-7 sm:h-8 w-32 sm:w-44 flex items-center">
            <Image
              src={activeLogoUrl}
              alt={settings?.logoText || 'Muhammad Maruf - Full-Stack Architect'}
              fill
              className="object-contain object-left group-hover:opacity-95 transition-opacity"
              priority
              referrerPolicy="no-referrer"
            />
          </div>
        </Link>

        {/* Desktop Navigation Links - Compact pill with zero text-wrapping */}
        <nav
          id="desktop-nav-links"
          className="hidden md:flex items-center gap-0.5 sm:gap-1 bg-surface/90 border border-border rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 shadow-2xs backdrop-blur-xs shrink-0"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                id={`nav-link-${link.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className={`text-xs font-mono px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold shadow-xs'
                    : 'text-foreground-muted hover:text-foreground hover:bg-surface-subtle'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTAs Desktop & Tablet (md+) */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
          {/* Availability Status Indicator (Shown on xl+ to preserve tablet/laptop space) */}
          <div
            id="nav-status-pill"
            className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-[11px] font-mono text-foreground shadow-2xs whitespace-nowrap shrink-0"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400" />
            </span>
            <span className="font-semibold text-emerald-800 dark:text-emerald-400 whitespace-nowrap">
              Open for Hire
            </span>
          </div>

          {/* Theme Mode Switcher: Segmented on 2xl, Compact on md/lg/xl */}
          <div className="hidden 2xl:block shrink-0">
            <ThemeToggle variant="segmented" id="desktop-theme-toggle-segmented" />
          </div>
          <div className="block 2xl:hidden shrink-0">
            <ThemeToggle variant="compact" id="desktop-theme-toggle-compact" />
          </div>

          {/* CV Button on large desktop */}
          <Link
            href="/resume"
            id="nav-resume-btn"
            className="hidden 2xl:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface hover:bg-surface-subtle border border-border text-foreground text-xs font-mono font-medium transition-colors shadow-2xs whitespace-nowrap shrink-0"
          >
            <FileDown className="w-3.5 h-3.5 text-accent" />
            <span>CV</span>
          </Link>

          {/* Primary Action CTA Button */}
          <Link
            href="/contact"
            id="nav-contact-btn"
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-mono font-bold tracking-tight transition-opacity shadow-xs hover:opacity-90 whitespace-nowrap shrink-0"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Header Actions (< md) */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <ThemeToggle variant="compact" />

          <Link
            href="/contact"
            className="px-3 py-1.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-mono font-bold shadow-2xs active:scale-95 transition-transform whitespace-nowrap"
          >
            Let&apos;s Talk
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            className="p-2 rounded-xl bg-surface text-foreground border border-border shadow-2xs cursor-pointer active:scale-95 transition-transform shrink-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer with Rich Micro-Interactions */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="md:hidden border-b border-border bg-background/98 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-4 shadow-2xl animate-in fade-in slide-in-from-top-3 duration-200"
        >
          {/* Top Status & Appearance Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-border gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 truncate">
                Available for Contract & Remote
              </span>
            </div>
            <ThemeToggle variant="compact" />
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col space-y-1.5">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-mono font-semibold transition-all ${
                    isActive
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-xs'
                      : 'text-foreground-muted bg-surface/60 hover:text-foreground hover:bg-surface border border-border/50'
                  }`}
                >
                  <span>{link.fullLabel || link.label}</span>
                  <ArrowUpRight className={`w-4 h-4 ${isActive ? 'opacity-90' : 'opacity-40'}`} />
                </Link>
              );
            })}
          </div>

          {/* Quick Action Footer in Drawer */}
          <div className="pt-3 border-t border-border grid grid-cols-2 gap-2">
            <Link
              href="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-surface border border-border text-xs font-mono text-foreground font-semibold shadow-2xs active:bg-surface-subtle"
            >
              <FileDown className="w-3.5 h-3.5 text-primary" />
              <span>Resume / CV</span>
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-mono font-bold shadow-xs active:opacity-90"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
