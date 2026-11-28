'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Github, Linkedin, Mail, MessageSquareCode, Phone, Shield } from 'lucide-react';

export function Footer() {
  const pathname = usePathname();

  // Don't render public footer on admin pages
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer
      id="main-footer"
      className="bg-[#0A0D14] dark:bg-[#06080C] border-t border-[#1A2130] text-slate-400 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#1A2130]">
          {/* Identity & Scope */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative h-9 w-48">
                <Image
                  src="/logo-dark.svg"
                  alt="Muhammad Maruf - Full-Stack Architect"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Frontend-focused Full-Stack Web & Mobile Application Developer with 3+ years of professional experience engineering resilient web architectures, enterprise ERPs, and high-performance applications.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-mono text-slate-500">
              <span>Khilgaon, Dhaka – 1219, Bangladesh</span>
              <span>•</span>
              <span className="text-emerald-400 font-medium">UTC+6 Available</span>
            </div>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Direct Contact
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:muhammad11maruf@gmail.com"
                id="footer-email-link"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors group"
              >
                <Mail className="w-4 h-4 text-accent" />
                <span>muhammad11maruf@gmail.com</span>
              </a>
              <a
                href="https://wa.me/8801821795775"
                target="_blank"
                rel="noreferrer"
                id="footer-whatsapp-link"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors group"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp: +8801821795775</span>
              </a>
              <div className="text-xs text-slate-500 pt-1">
                Alt Phone: +8801971795775
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Sitemap & Links
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/work" className="text-slate-300 hover:text-white transition-colors">
                  Selected Work & Systems
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-white transition-colors">
                  Engineering Philosophy
                </Link>
              </li>
              <li>
                <Link href="/experience" className="text-slate-300 hover:text-white transition-colors">
                  Career History & Companies
                </Link>
              </li>
              <li>
                <Link href="/resume" className="text-slate-300 hover:text-white transition-colors">
                  Comprehensive Resume
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-white transition-colors">
                  Direct Inquiry Form
                </Link>
              </li>
              <li className="pt-2 border-t border-[#1A2130]">
                <Link
                  href="/admin"
                  id="footer-admin-link"
                  className="inline-flex items-center gap-1.5 text-slate-500 hover:text-white transition-colors"
                >
                  <Shield className="w-3.5 h-3.5 text-accent" />
                  <span>CMS Console</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Muhammad Maruf. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://github.com/MuhammadMaruf11"
              target="_blank"
              rel="noreferrer"
              id="footer-github-link"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/muhammadmaruf11/"
              target="_blank"
              rel="noreferrer"
              id="footer-linkedin-link"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Linkedin className="w-4 h-4 text-sky-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://muhammad-maruf.vercel.app/"
              target="_blank"
              rel="noreferrer"
              id="footer-portfolio-link"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <span>Vercel Portfolio</span>
              <ArrowUpRight className="w-3 h-3 text-accent" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
