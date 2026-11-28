'use client';

import React from 'react';
import Link from 'next/link';
import { Download, ExternalLink, Github, Globe, Linkedin, Mail, MapPin, Phone, Printer, Share2 } from 'lucide-react';
import { Profile, Experience, Education, Technology, Project } from '@/lib/cms/types';

interface ResumeClientProps {
  profile: Profile;
  experience: Experience[];
  education: Education[];
  technologies: Technology[];
  projects: Project[];
}

export function ResumeClient({
  profile,
  experience,
  education,
  technologies,
  projects,
}: ResumeClientProps) {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleExportJSON = () => {
    const data = {
      profile,
      experience,
      education,
      technologies,
      featuredProjects: projects,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Muhammad_Maruf_Resume_${new Date().getFullYear()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Top Action Ribbon (Hidden when printing) */}
      <div className="print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-border bg-surface shadow-xs">
        <div className="space-y-0.5">
          <h2 className="text-sm font-bold text-foreground uppercase tracking-tight font-mono">
            Official Curriculum Vitae
          </h2>
          <p className="text-xs text-foreground-muted">
            Formatted for desktop review, ATS parsing, and high-fidelity PDF printing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handlePrint}
            id="resume-print-btn"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-mono font-bold tracking-tight transition-opacity shadow-xs cursor-pointer flex-1 sm:flex-initial"
          >
            <Printer className="w-3.5 h-3.5 text-accent" />
            <span>Print / Save as PDF</span>
          </button>

          <button
            onClick={handleExportJSON}
            id="resume-export-btn"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface-subtle hover:bg-surface border border-border text-foreground text-xs font-mono font-semibold transition-colors shadow-2xs cursor-pointer flex-1 sm:flex-initial"
            title="Download structured JSON data"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Printable Resume Canvas */}
      <div
        id="printable-resume-canvas"
        className="rounded-2xl border border-border bg-surface p-5 sm:p-8 md:p-12 space-y-8 sm:space-y-10 print:bg-white print:text-black print:p-0 print:border-none print:rounded-none shadow-xs text-foreground"
      >
        {/* Resume Header */}
        <header className="space-y-4 pb-8 border-b border-border print:border-neutral-300">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground print:text-black uppercase">
                {profile.name}
              </h1>
              <p className="text-xs sm:text-base font-semibold text-accent print:text-neutral-700 mt-1 uppercase font-mono">
                {profile.title}
              </p>
            </div>
            <div className="text-xs font-mono text-foreground-muted print:text-neutral-600">
              3+ Years Professional Experience
            </div>
          </div>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs pt-2 text-foreground-muted print:text-neutral-800">
            <div className="flex items-center gap-1.5 min-w-0">
              <Mail className="w-3.5 h-3.5 text-accent print:text-black shrink-0" />
              <a href={`mailto:${profile.email}`} className="hover:underline truncate font-mono">
                {profile.email}
              </a>
            </div>

            <div className="flex items-center gap-1.5 min-w-0">
              <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 print:text-black shrink-0" />
              <a href={`https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, '')}`} className="hover:underline truncate font-mono">
                {profile.whatsapp.split(',')[0]}
              </a>
            </div>

            <div className="flex items-center gap-1.5 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-accent print:text-black shrink-0" />
              <span className="truncate">{profile.location}</span>
            </div>

            <div className="flex items-center gap-1.5 min-w-0">
              <Globe className="w-3.5 h-3.5 text-accent print:text-black shrink-0" />
              <a href="https://muhammad-maruf.vercel.app/" target="_blank" rel="noreferrer" className="hover:underline truncate font-mono">
                muhammad-maruf.vercel.app
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-mono text-foreground-subtle print:text-neutral-600 pt-1">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:underline flex items-center gap-1">
              <Github className="w-3 h-3 shrink-0" />
              <span className="truncate">github.com/MuhammadMaruf11</span>
            </a>
            <span className="hidden sm:inline">•</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:underline flex items-center gap-1">
              <Linkedin className="w-3 h-3 text-sky-600 dark:text-sky-400 shrink-0" />
              <span className="truncate">linkedin.com/in/muhammadmaruf11</span>
            </a>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="space-y-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-accent print:text-neutral-900 border-b border-border print:border-neutral-300 pb-1">
            Professional Summary
          </h2>
          <p className="text-xs sm:text-sm text-foreground-muted print:text-neutral-800 leading-relaxed">
            Frontend-focused Full-Stack Web & Mobile Application Developer with 3+ years of professional experience engineering resilient web architectures, responsive client applications, and enterprise systems. Proven expertise integrating 350+ REST and GraphQL endpoints, designing multi-tenant SaaS interfaces, and crafting custom design systems with React, Next.js, and TypeScript, backed by practical Node.js and relational database engineering.
          </p>
        </section>

        {/* Technical Skills Matrix */}
        <section className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-accent print:text-neutral-900 border-b border-border print:border-neutral-300 pb-1">
            Technical Competencies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <span className="font-bold text-foreground print:text-black">Frontend Architecture:</span>
              <p className="text-foreground-muted print:text-neutral-700">
                React.js, Next.js (App Router, Server Components), TypeScript, JavaScript (ES6+), Tailwind CSS, Redux Toolkit, Context API, TanStack Query, HTML5, CSS3
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-bold text-foreground print:text-black">Backend & Mobile:</span>
              <p className="text-foreground-muted print:text-neutral-700">
                Node.js, Express.js, NestJS, RESTful APIs (350+ integrated), GraphQL, React Native, Expo
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-bold text-foreground print:text-black">Databases & Caching:</span>
              <p className="text-foreground-muted print:text-neutral-700">
                PostgreSQL, MongoDB, Prisma ORM, Redis (atomic locks & caching), Mongoose
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-bold text-foreground print:text-black">Infrastructure & Tooling:</span>
              <p className="text-foreground-muted print:text-neutral-700">
                Docker, Git, GitHub Actions, Linux VPS, Nginx, Postman, Figma, Cloudinary
              </p>
            </div>
          </div>
        </section>

        {/* Professional Experience */}
        <section className="space-y-6">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-accent print:text-neutral-900 border-b border-border print:border-neutral-300 pb-1">
            Professional Experience
          </h2>

          <div className="space-y-6">
            {experience.map((exp, expIdx) => (
              <div key={exp.id || `resume-exp-${expIdx}`} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-foreground print:text-black">
                      {exp.role} — <span className="font-semibold text-foreground-muted">{exp.company}</span>
                    </h3>
                    <div className="text-xs text-foreground-subtle print:text-neutral-600 font-mono">
                      {exp.location} • {exp.employmentType}
                    </div>
                  </div>
                  <div className="text-xs font-mono text-foreground-muted print:text-neutral-600 font-semibold">
                    {exp.startDate} — {exp.endDate}
                  </div>
                </div>

                <p className="text-xs text-foreground-muted print:text-neutral-800 leading-relaxed">
                  {exp.description}
                </p>

                <ul className="space-y-1 text-xs text-foreground-muted print:text-neutral-700">
                  {exp.responsibilities.map((r, rIdx) => (
                    <li key={`resume-resp-${exp.id}-${rIdx}`} className="flex items-start gap-1.5">
                      <span className="text-accent print:text-neutral-900">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Key Production Projects */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-accent print:text-neutral-900 border-b border-border print:border-neutral-300 pb-1">
            Selected Production & Full-Stack Projects
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.map((p, pIdx) => {
              const uniqueTechs = Array.from(
                new Set([...p.technologies.frontend, ...p.technologies.backend])
              ).slice(0, 4);

              return (
                <div
                  key={p.id || `resume-proj-${pIdx}`}
                  className="p-4 rounded-xl border border-border print:border-neutral-300 bg-surface-subtle print:bg-white space-y-1.5"
                >
                  <div className="flex items-baseline justify-between">
                    <h4 className="text-xs font-bold text-foreground print:text-black uppercase">
                      {p.name}
                    </h4>
                    <span className="text-[10px] font-mono text-foreground-subtle print:text-neutral-600">
                      {p.projectType}
                    </span>
                  </div>
                  <p className="text-[11px] text-foreground-muted print:text-neutral-700 line-clamp-2">
                    {p.shortDescription?.replace(/<[^>]*>?/gm, '')}
                  </p>
                  <div className="text-[10px] font-mono text-foreground-subtle print:text-neutral-600">
                    <strong className="text-foreground print:text-neutral-800">Stack:</strong>{' '}
                    {uniqueTechs.join(', ')}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-accent print:text-neutral-900 border-b border-border print:border-neutral-300 pb-1">
            Education
          </h2>

          <div className="space-y-3">
            {education.map((edu, eduIdx) => (
              <div key={edu.id || `resume-edu-${eduIdx}`} className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                <div>
                  <h3 className="text-xs font-bold text-foreground print:text-black">
                    {edu.degree} in {edu.subject || edu.field}
                  </h3>
                  <div className="text-xs text-foreground-muted print:text-neutral-600">
                    {edu.institution}
                  </div>
                </div>
                <div className="text-xs font-mono text-foreground-subtle print:text-neutral-600 font-semibold">
                  {edu.startYear || edu.startDate} — {edu.endYear || edu.endDate}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
