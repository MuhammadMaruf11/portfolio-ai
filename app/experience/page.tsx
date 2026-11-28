import React from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase, Calendar, CheckCircle2, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { getExperience, getProjects } from '@/lib/cms/store';

export const revalidate = 0;

export const metadata = {
  title: 'Experience & Career Milestones | Muhammad Maruf',
  description:
    'Detailed career history and technical impact of Muhammad Maruf at HSBLCO LLC, Infolook, and Digital Decoder Ltd.',
};

export default async function ExperiencePage() {
  const experience = await getExperience();
  const allProjects = await getProjects();

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-28 border-b border-border transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="space-y-4 pb-8 border-b border-border">
          <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>PROFESSIONAL CAREER RECORD • 3+ YEARS</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground uppercase leading-tight">
            Work Experience
          </h1>
          <p className="text-base text-foreground-muted max-w-2xl leading-relaxed">
            A comprehensive record of my engineering roles, verified responsibilities, integrated APIs, and real production systems delivered over 3+ years.
          </p>
        </div>

        {/* Quantified Metrics Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 sm:p-8 rounded-2xl border border-border bg-surface shadow-xs">
          <div className="space-y-1">
            <div className="text-2xl sm:text-4xl font-bold font-mono text-sky-600 dark:text-sky-400">350+</div>
            <div className="text-xs text-foreground-muted font-mono">REST & GraphQL APIs Integrated</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-4xl font-bold font-mono text-amber-600 dark:text-amber-400">3+ Years</div>
            <div className="text-xs text-foreground-muted font-mono">Continuous Engineering Tenure</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-4xl font-bold font-mono text-emerald-600 dark:text-emerald-400">20+</div>
            <div className="text-xs text-foreground-muted font-mono">Production Applications Shipped</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-4xl font-bold font-mono text-purple-600 dark:text-purple-400">5+</div>
            <div className="text-xs text-foreground-muted font-mono">Large-Scale Enterprise ERPs & SaaS</div>
          </div>
        </div>

        {/* Chronological Timeline */}
        <div className="space-y-10">
          {experience.map((exp, idx) => {
            const companyProjects = allProjects.filter((p) =>
              p.client?.toLowerCase().includes(exp.company.toLowerCase()) ||
              (exp.company.includes('HSBLCO') && p.slug.includes('smart-education')) ||
              (exp.company.includes('Digital Decoder') && (p.slug.includes('accounting') || p.slug.includes('club-erp'))) ||
              (exp.company.includes('Infolook') && p.slug.includes('infolook'))
            );

            const uniqueTechs = Array.from(new Set(exp.technologies || []));

            return (
              <div
                key={exp.id || `exp-page-${idx}`}
                className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6 shadow-xs hover:border-foreground-muted/40 transition-all duration-300"
              >
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-border">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <h2 className="text-lg sm:text-2xl font-bold text-foreground uppercase tracking-tight">
                        {exp.role}
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-subtle border border-border text-[11px] font-mono font-semibold text-foreground">
                        {exp.employmentType}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-sm text-foreground-muted pt-1">
                      <span className="font-bold text-foreground">{exp.company}</span>
                      {exp.companyUrl && (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-accent hover:underline transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <span className="text-foreground-subtle">•</span>
                      <span className="flex items-center gap-1 text-xs text-foreground-muted">
                        <MapPin className="w-3 h-3 text-accent" />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="px-3.5 py-1.5 rounded-lg bg-surface-subtle border border-border text-xs font-mono text-foreground font-bold shrink-0 self-start">
                    {exp.startDate} — {exp.endDate}
                  </div>
                </div>

                {/* Role Description */}
                <p className="text-sm text-foreground-muted leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Responsibilities */}
                <div className="space-y-2.5">
                  <div className="text-xs font-mono text-foreground uppercase tracking-wider font-bold">
                    Core Engineering Deliverables & Impact
                  </div>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li
                        key={`exp-resp-${exp.id}-${rIdx}`}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground-muted leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies used */}
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono text-foreground-subtle uppercase tracking-wider">
                    Technologies Deployed in Production
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {uniqueTechs.map((t, tIdx) => (
                      <span
                        key={`exp-page-tech-${exp.id}-${t}-${tIdx}`}
                        className="px-2.5 py-1 rounded-md bg-surface-subtle border border-border text-xs font-mono text-foreground-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Related Projects Built During this Tenure */}
                {companyProjects.length > 0 && (
                  <div className="pt-4 border-t border-border space-y-2">
                    <div className="text-xs font-mono text-foreground font-bold uppercase tracking-wider">
                      Featured Systems Delivered
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {companyProjects.map((cp) => (
                        <Link
                          key={`cp-link-${cp.id}`}
                          href={`/projects/${cp.slug}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-subtle hover:bg-surface border border-border text-xs font-mono text-foreground font-semibold transition-colors"
                        >
                          <span>{cp.name}</span>
                          <ArrowRight className="w-3 h-3 text-accent" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:opacity-90 text-primary-foreground font-mono font-bold text-xs tracking-tight transition-opacity shadow-xs"
          >
            <span>View Consolidated Resume / CV</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent" />
          </Link>
          <Link href="/contact" className="text-xs font-mono text-foreground-muted hover:text-foreground">
            Discuss a Role or Project →
          </Link>
        </div>
      </div>
    </div>
  );
}
