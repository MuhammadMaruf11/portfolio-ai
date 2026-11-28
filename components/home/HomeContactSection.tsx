'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { Profile } from '@/lib/cms/types';
import { ContactOrbitalCanvas } from '@/components/three/ContactOrbitalCanvas';

interface HomeContactSectionProps {
  profile: Profile;
}

export function HomeContactSection({ profile }: HomeContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/cms/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to submit inquiry.');
      }

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: unknown) {
      console.error('Contact submission error:', err);
      setStatus('error');
      const msg = err instanceof Error ? err.message : 'Error submitting message. Please email directly.';
      setErrorMessage(msg);
    }
  };

  return (
    <section
      id="home-contact-section"
      className="py-24 md:py-32 bg-[#0E1118] dark:bg-[#07090D] text-[#F8FAFC] border-t border-[#1F2536] relative overflow-hidden transition-colors duration-300"
    >
      {/* Interactive Three.js 3D Sculptural Torus-Knot & Particle Constellation */}
      <ContactOrbitalCanvas isTransmitting={status === 'submitting' || status === 'success'} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        {/* Editorial Statement */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 border-b border-[#1F2536] pb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>Direct Inquiry & Collaboration</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Let&apos;s discuss your next engineering project.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
            Whether you are scaling an enterprise product, planning a modern web application, or looking for a proven senior frontend and full-stack engineer — send a message below or reach out directly.
          </p>
        </motion.div>

        {/* Dual Column: Direct Contact Info & Live Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Direct Contacts */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, x: -20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#141824] border border-[#232B3E] space-y-6 shadow-xl">
              <div className="space-y-1">
                <h3 className="text-xs font-mono text-accent uppercase tracking-wider font-bold">
                  DIRECT ACCESS CHANNELS
                </h3>
                <p className="text-xs text-slate-400">
                  Immediate response guaranteed within 24 hours.
                </p>
              </div>

              <div className="space-y-4">
                {/* Email */}
                <div className="p-4 rounded-xl bg-[#0E111A] border border-[#232B3E] space-y-1 hover:border-accent/40 transition-colors">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <Mail className="w-3.5 h-3.5 text-accent" />
                    <span>DIRECT INBOX</span>
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-xs sm:text-sm font-semibold font-mono text-white hover:text-accent transition-colors block truncate"
                  >
                    {profile.email}
                  </a>
                </div>

                {/* WhatsApp */}
                {profile.whatsapp && (
                  <div className="p-4 rounded-xl bg-[#0E111A] border border-[#232B3E] space-y-1 hover:border-emerald-500/40 transition-colors">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                      <span>WHATSAPP DIRECT</span>
                    </div>
                    <a
                      href={`https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs sm:text-sm font-semibold font-mono text-white hover:text-emerald-400 transition-colors block"
                    >
                      {profile.whatsapp}
                    </a>
                  </div>
                )}

                {/* Location & Timezone */}
                <div className="p-4 rounded-xl bg-[#0E111A] border border-[#232B3E] space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    <span>CURRENT TIMEZONE</span>
                  </div>
                  <div className="text-xs font-mono text-slate-300">
                    Dhaka, Bangladesh (UTC+6) • Available for Remote & Global Relocation
                  </div>
                </div>
              </div>

              {/* Social Link Badges with Brand Accents */}
              <div className="pt-2 flex items-center gap-3">
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E111A] hover:bg-[#1A2030] border border-[#232B3E] text-xs font-mono text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E111A] hover:bg-[#1A2030] border border-[#232B3E] text-xs font-mono text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-sky-400" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: High-Density Message Form */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, x: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#141824] border border-[#232B3E] space-y-6 shadow-xl">
              <div className="space-y-1">
                <h3 className="text-lg font-bold uppercase tracking-tight text-white">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-slate-400">
                  Messages are sent directly to the internal dashboard with immediate email notification.
                </p>
              </div>

              {status === 'success' ? (
                <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-800 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h4 className="text-lg font-bold text-emerald-200 uppercase tracking-tight">
                    Inquiry Received Successfully
                  </h4>
                  <p className="text-xs text-emerald-300/80 max-w-md mx-auto">
                    Thank you for reaching out. Muhammad Maruf has received your inquiry and will reply shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-3 px-5 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-mono font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === 'error' && (
                    <div className="p-3 rounded-xl bg-red-950/50 border border-red-800 text-xs text-red-300 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono text-slate-400 uppercase">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Sarah Jenkins"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#0E111A] border border-[#232B3E] text-base sm:text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono text-slate-400 uppercase">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="sarah@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#0E111A] border border-[#232B3E] text-base sm:text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-slate-400 uppercase">
                      Inquiry Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Senior Frontend Role / Next.js Architectural Project"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0E111A] border border-[#232B3E] text-base sm:text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-slate-400 uppercase">
                      Project Details / Scope *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe the opportunity, timeline, tech stack, or problem you want to solve..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0E111A] border border-[#232B3E] text-base sm:text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-accent transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-4 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 cursor-pointer shadow-lg hover:shadow-xl active:scale-98"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting to Dashboard...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-accent" />
                        <span>Transmit Direct Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
