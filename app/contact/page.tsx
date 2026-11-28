import React from 'react';
import { getProfile } from '@/lib/cms/store';
import { ContactForm } from '@/components/contact/ContactForm';
import { Github, Linkedin, Mail, MapPin, Phone, Clock, MessageSquare } from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Contact & Inquiry | Muhammad Maruf',
  description:
    'Get in touch with Muhammad Maruf for frontend leadership, full-stack development, consulting, or technical collaboration.',
};

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-28 border-b border-border transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="space-y-4 pb-8 border-b border-border">
          <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>INITIATE DIRECT COMMUNICATION</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground uppercase leading-tight">
            Let&apos;s Connect
          </h1>
          <p className="text-base text-foreground-muted max-w-2xl leading-relaxed">
            I am available for full-time frontend/full-stack engineering roles, contract architectural projects, and strategic technical consulting. Reach out via the form or through my direct channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl border border-border bg-surface space-y-5 shadow-xs">
              <div className="space-y-1">
                <h3 className="text-xs font-mono font-bold text-accent uppercase tracking-wider">
                  Direct Channels
                </h3>
                <p className="text-xs text-foreground-muted">
                  Immediate response guaranteed within 24 hours.
                </p>
              </div>

              <div className="space-y-4 text-xs">
                {/* Email */}
                <div className="p-4 rounded-xl bg-surface-subtle border border-border space-y-1">
                  <div className="flex items-center gap-2 text-foreground-muted font-mono text-[11px] uppercase font-semibold">
                    <Mail className="w-3.5 h-3.5 text-accent" />
                    <span>Primary Email</span>
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-xs sm:text-sm font-bold font-mono text-foreground hover:text-accent transition-colors block truncate"
                  >
                    {profile.email}
                  </a>
                </div>

                {/* WhatsApp */}
                <div className="p-4 rounded-xl bg-surface-subtle border border-border space-y-1">
                  <div className="flex items-center gap-2 text-foreground-muted font-mono text-[11px] uppercase font-semibold">
                    <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>WhatsApp / Direct Call</span>
                  </div>
                  <a
                    href={`https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs sm:text-sm font-bold font-mono text-foreground hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block truncate"
                  >
                    {profile.whatsapp}
                  </a>
                </div>

                {/* Location & Timezone */}
                <div className="p-4 rounded-xl bg-surface-subtle border border-border space-y-1">
                  <div className="flex items-center gap-2 text-foreground-muted font-mono text-[11px] uppercase font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    <span>Location & Timezone</span>
                  </div>
                  <div className="text-sm font-bold text-foreground">
                    {profile.location}
                  </div>
                  <div className="text-[11px] text-foreground-subtle font-mono">
                    Bangladesh Standard Time (BST) • UTC+6 (Comfortable working across US, European, and APAC overlaps)
                  </div>
                </div>

                {/* Social Profiles */}
                <div className="pt-2 flex items-center gap-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-surface-subtle border border-border hover:bg-surface text-xs font-mono font-semibold text-foreground flex items-center justify-center gap-2 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-surface-subtle border border-border hover:bg-surface text-xs font-mono font-semibold text-foreground flex items-center justify-center gap-2 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Current Status Pill */}
            <div className="p-6 rounded-2xl border border-border bg-surface text-xs text-foreground-muted space-y-2 shadow-xs">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-mono font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>STATUS: AVAILABLE FOR HIRE</span>
              </div>
              <p className="leading-relaxed">
                Open for remote engineering positions, high-growth startup contracts, or consulting assignments. Able to start immediately or within standard 2-week notice.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
