import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  FileDown,
  Layers,
  Terminal,
  UserCheck,
  Sparkles,
  MapPin,
  Mail,
  Phone,
  Github,
  Linkedin,
  ShieldCheck,
} from "lucide-react";
import { getProfile, getTechnologies } from "@/lib/cms/store";

export const revalidate = 0;

export const metadata = {
  title: "About Muhammad Maruf — Architectural Philosophy & Approach",
  description:
    "Self-taught software developer with 3+ years experience building scalable web solutions, ERPs, and modern frontend systems.",
};

export default async function AboutPage() {
  const profile = await getProfile();
  const aboutImage = profile.aboutImageUrl || profile.avatarUrl;

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-28 border-b border-border transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="space-y-4 pb-8 border-b border-border">
          <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>ARCHITECTURAL PHILOSOPHY & HUMAN ROOTS</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground uppercase leading-tight">
            About & Approach
          </h1>
          <p className="text-lg text-foreground-muted leading-relaxed font-normal">
            {profile.shortBio}
          </p>
        </div>

        {/* Featured Developer Portrait & Identity Card (Driven by CMS) */}
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-xs overflow-hidden relative">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Developer Image / Portrait */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-4/5 sm:aspect-square md:aspect-4/5 rounded-2xl overflow-hidden border-2 border-border shadow-md bg-surface-subtle group">
                {aboutImage ? (
                  <Image
                    src={aboutImage}
                    alt={
                      profile.aboutImageAlt ||
                      profile.avatarAlt ||
                      `${profile.name} - Developer Portrait`
                    }
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-foreground-muted">
                    <span className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xl mb-3">
                      MM
                    </span>
                    <span className="text-xs font-mono">No photo set</span>
                    <span className="text-[11px] text-foreground-subtle mt-1">
                      Upload via CMS Profile
                    </span>
                  </div>
                )}

                {/* Status Overlay Badge */}
                <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-background/85 backdrop-blur-md border border-border/80 text-xs font-mono flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="text-foreground truncate font-medium">
                    {profile.availabilityStatus || "Available for Select Roles"}
                  </span>
                </div>
              </div>
            </div>

            {/* Credentials & Summary */}
            <div className="md:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-subtle border border-accent/20 text-accent text-xs font-mono font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>VERIFIED ARCHITECT & LEAD</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                  {profile.name}
                </h2>
                <p className="text-sm sm:text-base text-accent font-medium leading-snug">
                  {profile.title}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
                {profile.bio}
              </p>

              {/* Quick Details */}
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
                <div className="p-3 rounded-xl bg-surface-subtle border border-border space-y-1">
                  <div className="text-foreground-subtle text-[11px]">
                    LOCATION
                  </div>
                  <div className="font-bold text-foreground truncate">
                    {profile.location || "Dhaka, Bangladesh"}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-surface-subtle border border-border space-y-1">
                  <div className="text-foreground-subtle text-[11px]">
                    EXPERIENCE
                  </div>
                  <div className="font-bold text-foreground">
                    {profile.yearsOfExperience}+ Years Production
                  </div>
                </div>
              </div>

              {/* Communication Links */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {profile.resumeUrl && (
                  <Link
                    href={profile.resumeUrl}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold font-mono tracking-tight hover:opacity-90 transition-opacity shadow-xs"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Download CV</span>
                  </Link>
                )}
                {profile.whatsapp && (
                  <a
                    href={`https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-subtle hover:bg-surface border border-border text-foreground text-xs font-mono font-semibold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-500" />
                    <span>WhatsApp</span>
                  </a>
                )}
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-subtle hover:bg-surface border border-border text-foreground text-xs font-mono font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-accent" />
                    <span>Email</span>
                  </a>
                )}
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-surface-subtle hover:bg-surface border border-border text-foreground-muted hover:text-foreground transition-colors"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-surface-subtle hover:bg-surface border border-border text-foreground-muted hover:text-foreground transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Core Narrative / Human Story */}
        <div className="space-y-8 text-foreground text-sm sm:text-base leading-relaxed">
          <div className="p-8 rounded-2xl border border-border bg-surface space-y-4 shadow-xs">
            <h2 className="text-xl font-bold text-foreground uppercase tracking-tight">
              Self-Taught Roots & Pragmatic Product Thinking
            </h2>
            <p className="text-foreground-muted">
              I began my software engineering journey as a self-taught
              programmer driven by an intense curiosity for how digital
              platforms handle high-density business logic. Over the past 3+
              years, that curiosity evolved into shipping mission-critical ERP
              software, multi-tenant EdTech platforms, AI voice automation
              systems, and high-concurrency reservation portals.
            </p>
            <p className="text-foreground-muted">
              Because I learned by building end-to-end applications from the
              ground up, I approach every project with an appreciation for the
              whole stack. Even when my primary role on a project is Frontend
              Lead, I structure client components with full awareness of backend
              query costs, database indexes, and network latency.
            </p>
          </div>

          {/* Guiding Principles */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-foreground uppercase tracking-tight font-mono">
              Four Guiding Principles
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-border bg-surface space-y-2.5 shadow-xs border-l-4 border-l-amber-500">
                <div className="text-xs font-mono text-amber-600 dark:text-amber-400 uppercase tracking-wider font-bold">
                  01. Frontend is an Architecture, Not a Skin
                </div>
                <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
                  A beautiful UI is useless if it leaks memory, re-renders
                  indiscriminately, or shifts during layout hydration. I treat
                  state trees, cache normalization, and bundle boundaries as
                  fundamental architecture.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-surface space-y-2.5 shadow-xs border-l-4 border-l-sky-500">
                <div className="text-xs font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider font-bold">
                  02. Strict API Contracts & Resilience
                </div>
                <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
                  Having integrated over 350+ REST and GraphQL endpoints across
                  Laravel, Nest.js, and Express backends, I anticipate partial
                  failures, network drops, and schema drift with thorough error
                  boundaries and optimistic state rollbacks.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-surface space-y-2.5 shadow-xs border-l-4 border-l-emerald-500">
                <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-bold">
                  03. No Fabrications, Clear Boundaries
                </div>
                <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
                  I clearly delineate what I built versus what teammates
                  handled. Transparency builds lasting engineering trust with
                  hiring managers, founders, and cross-functional teams.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-surface space-y-2.5 shadow-xs border-l-4 border-l-purple-500">
                <div className="text-xs font-mono text-purple-600 dark:text-purple-400 uppercase tracking-wider font-bold">
                  04. Modern Tooling with Human Review
                </div>
                <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
                  I embrace modern agentic workflows (Cursor, Antigravity AI,
                  Ollama with Qwen2.5-Coder) to accelerate boilerplate tasks,
                  while applying strict human verification, type safety, and
                  architectural discipline.
                </p>
              </div>
            </div>
          </div>

          {/* Development Setup & Hardware */}
          <div className="p-6 sm:p-8 rounded-2xl border border-border bg-surface space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider font-bold">
              <Terminal className="w-4 h-4" />
              <span>Workspace & Development Tools</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs font-mono">
              <div className="space-y-1">
                <div className="font-bold text-foreground">
                  Daily Editor & AI
                </div>
                <div className="text-foreground-muted">
                  VS Code, Cursor AI, Antigravity AI
                </div>
              </div>
              <div className="space-y-1">
                <div className="font-bold text-foreground">
                  Version Control & CI
                </div>
                <div className="text-foreground-muted">
                  Git, GitHub Actions, Docker, Linux VPS
                </div>
              </div>
              <div className="space-y-1">
                <div className="font-bold text-foreground">
                  Design & Inspection
                </div>
                <div className="text-foreground-muted">
                  Figma, Chrome DevTools, Lighthouse, Postman
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:opacity-90 text-primary-foreground font-mono font-bold text-xs tracking-tight transition-opacity shadow-xs"
          >
            <span>Explore My Work</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent" />
          </Link>

          <div className="flex items-center gap-4 text-xs font-mono text-foreground-muted">
            <Link
              href="/experience"
              className="hover:text-foreground transition-colors"
            >
              Career Timeline →
            </Link>
            <Link
              href="/contact"
              className="hover:text-foreground transition-colors"
            >
              Direct Contact →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
