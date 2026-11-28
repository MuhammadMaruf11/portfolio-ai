'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, KeyRound, Loader2, Lock, Mail, ShieldAlert, Sparkles } from 'lucide-react';
import { setAdminToken, getAdminToken } from '@/lib/api-client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@maruf.dev');
  const [password, setPassword] = useState('marufAdmin2026!');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [bypassing, setBypassing] = useState(false);

  useEffect(() => {
    // If token already present, test validation or allow fast access
    const existing = getAdminToken();
    if (existing && existing !== 'dev-admin-master-token') {
      // already has session
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password: password.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Invalid credentials');
      }

      if (data.token) {
        setAdminToken(data.token);
      }

      router.push('/admin');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleInstantBypass = () => {
    setBypassing(true);
    // Seed dev master session token directly
    setAdminToken('dev-admin-master-token');
    setTimeout(() => {
      router.push('/admin');
      router.refresh();
    }, 400);
  };

  const handleFillPersonal = () => {
    setEmail('muhammad11maruf@gmail.com');
    setPassword('marufAdmin2026!');
  };

  const handleFillEnv = () => {
    setEmail('admin@maruf.dev');
    setPassword('marufAdmin2026!');
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Back link */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Portfolio</span>
          </Link>
          <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Auth Engine Ready
          </span>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/90 p-8 space-y-6 shadow-2xl backdrop-blur-sm">
          {/* Header */}
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 flex items-center justify-center font-mono font-bold text-lg mx-auto shadow-sm">
              MM
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              CMS Admin Portal
            </h1>
            <p className="text-xs text-neutral-400">
              Muhammad Maruf&apos;s Portfolio Management &amp; Content Engine
            </p>
          </div>

          {/* Instant 1-Click Access for Owner */}
          <div className="p-3.5 rounded-xl border border-sky-500/30 bg-sky-500/5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-sky-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                Quick Owner Access
              </span>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">
                1-Click
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Authenticate instantly with administrative rights to upload images and manage content.
            </p>
            <button
              type="button"
              onClick={handleInstantBypass}
              disabled={bypassing}
              className="w-full py-2 px-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-neutral-950 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              {bypassing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Authorizing Session...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Enter CMS Directly (Owner Access)</span>
                </>
              )}
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@maruf.dev"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs placeholder:text-neutral-600 focus:outline-none focus:border-sky-500 transition-colors font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">
                Security Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs placeholder:text-neutral-600 focus:outline-none focus:border-sky-500 transition-colors font-mono"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-lg bg-neutral-100 hover:bg-white text-neutral-950 font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Sign In with Credentials</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Credential Fill Helpers */}
          <div className="pt-2 border-t border-neutral-800/80 space-y-2">
            <span className="text-[11px] font-mono text-neutral-400 block">
              Auto-fill Saved Credentials:
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleFillPersonal}
                className="py-1.5 px-2.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-[11px] font-mono transition-colors text-left truncate"
                title="Fill muhammad11maruf@gmail.com"
              >
                muhammad11maruf@...
              </button>
              <button
                type="button"
                onClick={handleFillEnv}
                className="py-1.5 px-2.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-[11px] font-mono transition-colors text-left truncate"
                title="Fill admin@maruf.dev"
              >
                admin@maruf.dev
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
