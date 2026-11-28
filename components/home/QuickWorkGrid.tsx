'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  Terminal,
  UserCheck,
  Sparkles,
} from 'lucide-react';
import { Project } from '@/lib/cms/types';
import { getProjectAtmosphere } from '@/lib/theme/atmospheres';

interface QuickWorkGridProps {
  projects: Project[];
}

export function QuickWorkGrid({ projects }: QuickWorkGridProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  // Derive dynamic category counts directly from projects in CMS
  const dynamicCategories = useMemo(() => {
    const counts: Record<string, number> = { All: projects.length };

    projects.forEach((p) => {
      if (p.projectType) {
        counts[p.projectType] = (counts[p.projectType] || 0) + 1;
      }
      if (Array.isArray(p.categories)) {
        p.categories.forEach((cat) => {
          if (cat && cat !== p.projectType) {
            counts[cat] = (counts[cat] || 0) + 1;
          }
        });
      }
    });

    return [
      { name: 'All', count: projects.length },
      ...Object.keys(counts)
        .filter((k) => k !== 'All')
        .map((name) => ({ name, count: counts[name] }))
        .sort((a, b) => b.count - a.count),
    ];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (activeCategory === 'All') return true;
      const cat = activeCategory.toLowerCase();
      return (
        p.projectType?.toLowerCase() === cat ||
        (p.categories || []).some((c) => c.toLowerCase() === cat)
      );
    });
  }, [projects, activeCategory]);

  return (
    <section
      id="work-grid-section"
      className="py-24 md:py-32 border-b border-border bg-background text-foreground transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 gap-6 border-b border-border">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-mono text-foreground-muted">
              <Layers className="w-3.5 h-3.5 text-primary" />
              <span>Project Catalog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Selected Work & Deployments
            </h2>
            <p className="text-base text-foreground-muted max-w-xl leading-relaxed">
              Explore production applications spanning enterprise ERPs, e-commerce engines, and real-time client platforms.
            </p>
          </div>

          <Link
            href="/work"
            className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-mono font-bold tracking-tight transition-all duration-200 shadow-sm w-full sm:w-auto self-stretch sm:self-auto md:self-end"
          >
            <span className="hidden sm:inline">Browse Full Technical Archive ({projects.length})</span>
            <span className="inline sm:hidden">Full Technical Archive ({projects.length})</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Dynamic Category Tabs Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {dynamicCategories.slice(0, 8).map((cat) => {
            const isActive = activeCategory === cat.name;

            return (
              <button
                key={`cat-pill-${cat.name}`}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all shrink-0 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold shadow-xs border border-neutral-900 dark:border-white'
                    : 'bg-surface text-foreground-muted border border-border hover:text-foreground hover:bg-surface-subtle'
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${
                    isActive
                      ? 'bg-white/20 text-white dark:bg-black/15 dark:text-neutral-950 font-bold'
                      : 'bg-surface-subtle text-foreground-subtle'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.slice(0, 9).map((project, idx) => {
            const atmosphere = getProjectAtmosphere(project.projectAtmosphere, project.slug);
            const uniqueTechs = Array.from(
              new Set([
                ...(project.technologies?.frontend || []).slice(0, 3),
                ...(project.technologies?.backend || []).slice(0, 2),
                ...(project.technologies?.database || []).slice(0, 1),
              ])
            );

            return (
              <div
                key={project.id || `proj-${idx}`}
                className="group rounded-2xl border border-border bg-surface hover:border-foreground-muted/40 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xs hover:shadow-lg hover:-translate-y-1"
              >
                {/* Media Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141720] border-b border-border">
                  <Image
                    src={project.media.coverImage}
                    alt={project.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />

                  {/* Type Badge with Atmosphere Palette */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold shadow-md ${atmosphere.badgeClass}`}
                    >
                      {project.projectType}
                    </span>
                    {project.client && (
                      <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] font-mono">
                        {project.client}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: atmosphere.accent }}
                      />
                      <span
                        className="text-[10px] font-mono font-bold uppercase tracking-wider"
                        style={{ color: atmosphere.accent }}
                      >
                        {atmosphere.label}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-accent transition-colors uppercase">
                      <Link href={`/projects/${project.slug}`}>{project.name}</Link>
                    </h3>

                    <p className="text-xs text-foreground-muted line-clamp-2 leading-relaxed">
                      {project.shortDescription?.replace(/<[^>]*>?/gm, '')}
                    </p>
                  </div>

                  {/* Personal Contribution callout */}
                  <div className="p-3 rounded-xl bg-surface-subtle border border-border flex items-start gap-2">
                    <UserCheck className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <div className="text-[11px] text-foreground-muted leading-snug">
                      <strong className="text-foreground font-mono">{project.myRole}: </strong>
                      <span className="line-clamp-2">
                        {project.personalContribution?.overview?.replace(/<[^>]*>?/gm, '') ||
                          'Frontend architecture and full-stack integration.'}
                      </span>
                    </div>
                  </div>

                  {/* Deduplicated Tech Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {uniqueTechs.map((tech, tIdx) => (
                      <span
                        key={`quick-tech-${project.id}-${tech}-${tIdx}`}
                        className="px-2 py-0.5 rounded-md bg-surface-subtle border border-border text-[10px] font-mono text-foreground-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer with Links */}
                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-foreground hover:text-accent transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 text-accent group-hover:translate-x-0.5 transition-transform" />
                    </Link>

                    <div className="flex items-center gap-3 text-xs font-mono text-foreground-muted">
                      {project.links?.liveUrl && (
                        <a
                          href={project.links.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-foreground flex items-center gap-1"
                          title="Live Project"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3 h-3 text-accent" />
                        </a>
                      )}
                      {project.links?.githubUrl && (
                        <a
                          href={project.links.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-foreground flex items-center gap-1"
                          title="GitHub Source"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
