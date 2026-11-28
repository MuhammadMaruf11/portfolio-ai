'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  LayoutGrid,
  List,
  Search,
  UserCheck,
  Cpu,
  Layers,
  Sparkles,
  X,
  Box,
} from 'lucide-react';
import { Project } from '@/lib/cms/types';
import { getProjectAtmosphere } from '@/lib/theme/atmospheres';
import { Tilt3DCard } from '@/components/motion/Tilt3DCard';
import { ProjectBlueprint3D } from '@/components/three/ProjectBlueprint3D';

interface WorkArchiveClientProps {
  initialProjects: Project[];
}

export function WorkArchiveClient({ initialProjects }: WorkArchiveClientProps) {
  const shouldReduceMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [active3DProject, setActive3DProject] = useState<Project | null>(null);

  // Dynamically derive unique categories directly from CMS projects
  const dynamicCategories = useMemo(() => {
    const categoryCounts: Record<string, number> = { All: initialProjects.length };

    initialProjects.forEach((p) => {
      if (p.projectType) {
        categoryCounts[p.projectType] = (categoryCounts[p.projectType] || 0) + 1;
      }
      if (Array.isArray(p.categories)) {
        p.categories.forEach((cat) => {
          if (cat && cat !== p.projectType) {
            categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
          }
        });
      }
    });

    const categoryList = Object.keys(categoryCounts).map((cat) => ({
      name: cat,
      count: categoryCounts[cat],
    }));

    return [
      { name: 'All', count: initialProjects.length },
      ...categoryList
        .filter((c) => c.name !== 'All')
        .sort((a, b) => b.count - a.count),
    ];
  }, [initialProjects]);

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((p) => {
      // Category check
      if (activeCategory !== 'All') {
        const cat = activeCategory.toLowerCase();
        const matchesType = p.projectType?.toLowerCase() === cat;
        const matchesCat = (p.categories || []).some((c) => c.toLowerCase() === cat);
        if (!matchesType && !matchesCat) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesDesc = (p.shortDescription || '').toLowerCase().includes(q);
        const matchesClient = (p.client || '').toLowerCase().includes(q);
        const matchesRole = (p.myRole || '').toLowerCase().includes(q);
        const matchesTech =
          (p.technologies?.frontend || []).some((t) => t.toLowerCase().includes(q)) ||
          (p.technologies?.backend || []).some((t) => t.toLowerCase().includes(q)) ||
          (p.technologies?.database || []).some((t) => t.toLowerCase().includes(q));

        if (!matchesName && !matchesDesc && !matchesClient && !matchesRole && !matchesTech) {
          return false;
        }
      }

      return true;
    });
  }, [initialProjects, activeCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Controls Bar: Search + Category Pills + View Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-subtle" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tech (e.g. Next.js, Redis, NestJS), name, role..."
            className="w-full pl-10 pr-16 py-3 rounded-xl bg-surface border border-border text-foreground placeholder:text-foreground-subtle text-base sm:text-xs font-mono focus:outline-none focus:border-accent transition-colors shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-subtle hover:text-foreground text-xs font-mono p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* View mode toggle + Counter badge */}
        <div className="flex items-center gap-3 self-end lg:self-center">
          <motion.span
            key={filteredProjects.length}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-mono text-foreground-muted"
          >
            <strong className="text-foreground">{filteredProjects.length}</strong> of {initialProjects.length} Systems
          </motion.span>
          <div className="flex items-center bg-surface border border-border rounded-xl p-1 shadow-2xs">
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                viewMode === 'cards'
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-semibold shadow-2xs'
                  : 'text-foreground-muted hover:text-foreground'
              }`}
              title="Editorial Cards View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-semibold shadow-2xs'
                  : 'text-foreground-muted hover:text-foreground'
              }`}
              title="Compact Technical Matrix Table"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Category Filter Pills with High-Contrast Spring Physics Indicator */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {dynamicCategories.map((cat) => {
          const isActive = activeCategory === cat.name;
          return (
            <button
              key={`cat-btn-${cat.name}`}
              onClick={() => setActiveCategory(cat.name)}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-colors shrink-0 cursor-pointer focus:outline-none ${
                isActive
                  ? 'text-white dark:text-neutral-950 font-bold shadow-sm border border-neutral-900 dark:border-white'
                  : 'text-foreground-muted bg-surface hover:text-foreground hover:bg-surface-subtle border border-border'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCategoryIndicator"
                  className="absolute inset-0 bg-neutral-900 dark:bg-white rounded-[11px] shadow-xs"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10">{cat.name}</span>
              <span
                className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-md font-mono transition-colors ${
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

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-20 text-center rounded-2xl border border-border bg-surface p-8 space-y-3 shadow-xs"
        >
          <p className="text-sm font-semibold text-foreground">
            No projects matched your search criteria.
          </p>
          <p className="text-xs text-foreground-muted max-w-md mx-auto">
            Try adjusting your query or resetting the category filter to explore the full engineering catalog.
          </p>
          <button
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:opacity-90 text-xs font-mono font-bold cursor-pointer shadow-xs"
          >
            Reset Filters
          </button>
        </motion.div>
      )}

      {/* CARDS VIEW - Gorgeous spring-physics layout transition with atmospheric glow */}
      {viewMode === 'cards' && filteredProjects.length > 0 && (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const atmosphere = getProjectAtmosphere(project.projectAtmosphere, project.slug);
              const uniqueTechs = Array.from(
                new Set([
                  ...(project.technologies?.frontend || []).slice(0, 3),
                  ...(project.technologies?.backend || []).slice(0, 2),
                  ...(project.technologies?.database || []).slice(0, 1),
                ])
              );

              return (
                <motion.div
                  layout
                  key={project.id || project.slug}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.88,
                          y: 28,
                          filter: 'blur(8px)',
                        }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          scale: 1,
                          y: 0,
                          filter: 'blur(0px)',
                          transition: {
                            duration: 0.45,
                            ease: [0.16, 1, 0.3, 1],
                            delay: Math.min(idx * 0.04, 0.28),
                          },
                        }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.85,
                          y: -20,
                          filter: 'blur(8px)',
                          transition: { duration: 0.24, ease: 'easeInOut' },
                        }
                  }
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -6,
                          transition: { duration: 0.25, ease: 'easeOut' },
                        }
                  }
                  className="group relative flex flex-col"
                >
                  <Tilt3DCard
                    intensity={5.5}
                    glareColor={`${atmosphere.accent}28`}
                    className="h-full rounded-2xl border border-border bg-surface hover:border-foreground/30 transition-colors flex flex-col justify-between overflow-hidden shadow-2xs hover:shadow-xl"
                  >
                    {/* Atmospheric Glow Aura on Hover */}
                    <div
                      className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg pointer-events-none -z-10"
                      style={{ backgroundColor: `${atmosphere.accent}20` }}
                    />

                  {/* Media Thumbnail with smooth zoom and subtle ambient gradient */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141720] border-b border-border">
                    <Image
                      src={project.media.coverImage}
                      alt={project.name}
                      fill
                      className="object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-80 group-hover:opacity-70 transition-opacity" />

                    {/* Atmosphere Badges */}
                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5 z-10">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold shadow-md ${atmosphere.badgeClass}`}
                      >
                        {project.projectType}
                      </span>
                      {project.client && (
                        <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] font-mono border border-white/10">
                          {project.client}
                        </span>
                      )}
                    </div>

                    {project.media.gallery && project.media.gallery.length > 0 && (
                      <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono text-white border border-white/10">
                        {project.media.gallery.length} screenshots
                      </div>
                    )}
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

                      <h3 className="text-base font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                        <Link href={`/projects/${project.slug}`}>{project.name}</Link>
                      </h3>
                      <p className="text-xs text-foreground-muted line-clamp-2 leading-relaxed">
                        {project.shortDescription?.replace(/<[^>]*>?/gm, '')}
                      </p>
                    </div>

                    {/* Personal Contribution callout */}
                    <div className="p-3 rounded-xl bg-surface-subtle border border-border flex items-start gap-2">
                      <UserCheck className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <div className="text-[11px] text-foreground-muted leading-snug">
                        <strong className="text-foreground font-mono">{project.myRole}: </strong>
                        <span className="line-clamp-2">
                          {project.personalContribution?.overview?.replace(/<[^>]*>?/gm, '') ||
                            'Frontend architecture and full-stack API design'}
                        </span>
                      </div>
                    </div>

                    {/* Deduplicated Tech Tags */}
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[10px] font-mono text-foreground-subtle uppercase tracking-wider">
                        Verified Stack
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {uniqueTechs.map((tech, tIdx) => (
                          <span
                            key={`work-tech-${project.id}-${tech}-${tIdx}`}
                            className="px-2 py-0.5 rounded-md bg-surface-subtle border border-border text-[10px] font-mono text-foreground-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links / Actions */}
                    <div className="pt-4 border-t border-border flex items-center justify-between">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-foreground hover:text-primary transition-colors"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 text-primary group-hover:translate-x-1 transition-transform" />
                      </Link>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setActive3DProject(project)}
                          title="Inspect 3D Architecture Model"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-surface-subtle hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 border border-border text-[10px] font-mono font-bold text-foreground transition-colors cursor-pointer"
                        >
                          <Box className="w-3.5 h-3.5 text-sky-500" />
                          <span>3D</span>
                        </button>
                        {project.links?.githubUrl && (
                          <a
                            href={project.links.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="GitHub Repository"
                            className="p-1.5 rounded-lg hover:bg-surface-subtle text-foreground-muted hover:text-foreground transition-colors"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.links?.liveUrl && (
                          <a
                            href={project.links.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Live Application"
                            className="p-1.5 rounded-lg hover:bg-surface-subtle text-foreground-muted hover:text-foreground transition-colors"
                          >
                            <ExternalLink className="w-4 h-4 text-primary" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* TABLE VIEW with graceful exit/entry transitions */}
      {viewMode === 'table' && filteredProjects.length > 0 && (
        <div className="rounded-2xl border border-border bg-surface overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-surface-subtle border-b border-border text-foreground-subtle uppercase text-[10px]">
                <tr>
                  <th className="py-3.5 px-5">Project</th>
                  <th className="py-3.5 px-5">Client / Domain</th>
                  <th className="py-3.5 px-5">Role</th>
                  <th className="py-3.5 px-5">Architecture & Stack</th>
                  <th className="py-3.5 px-5">Year</th>
                  <th className="py-3.5 px-5 text-right">Links</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, idx) => {
                    const atmosphere = getProjectAtmosphere(project.projectAtmosphere, project.slug);
                    const uniqueTechs = Array.from(
                      new Set([
                        ...(project.technologies?.frontend || []).slice(0, 3),
                        ...(project.technologies?.backend || []).slice(0, 2),
                      ])
                    );

                    return (
                      <motion.tr
                        layout
                        key={project.id || `work-table-${idx}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.3, delay: idx * 0.02 } }}
                        exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
                        className="hover:bg-surface-subtle transition-colors group"
                      >
                        <td className="py-4 px-5">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5"
                          >
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: atmosphere.accent }}
                            />
                            <span>{project.name}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                          </Link>
                          <div className="text-[11px] text-foreground-muted font-sans line-clamp-1 mt-0.5">
                            {project.shortDescription?.replace(/<[^>]*>?/gm, '')}
                          </div>
                        </td>
                        <td className="py-4 px-5 text-foreground-muted">
                          <div className="font-semibold text-foreground">{project.client || '—'}</div>
                          <div className="text-[10px] text-foreground-subtle">{project.industry || project.projectType}</div>
                        </td>
                        <td className="py-4 px-5 text-foreground-muted">
                          <span className="px-2.5 py-1 rounded-md bg-surface-subtle border border-border text-[10px] font-semibold text-foreground">
                            {project.myRole}
                          </span>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex flex-wrap gap-1 max-w-xs">
                            {uniqueTechs.map((t, tIdx) => (
                              <span
                                key={`table-tech-${project.id}-${t}-${tIdx}`}
                                className="px-2 py-0.5 rounded-md bg-surface-subtle border border-border text-[10px] text-foreground-muted"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 px-5 text-foreground-subtle whitespace-nowrap">
                          {project.startDate}
                        </td>
                        <td className="py-4 px-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setActive3DProject(project)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-surface-subtle hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 border border-border text-[10px] font-bold transition-colors cursor-pointer"
                              title="Inspect 3D Model"
                            >
                              <Box className="w-3.5 h-3.5 text-sky-500" />
                              <span>3D</span>
                            </button>
                            {project.links?.githubUrl && (
                              <a
                                href={project.links.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-md hover:bg-surface-subtle text-foreground-muted hover:text-foreground transition-colors"
                                title="GitHub Source"
                              >
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                            {project.links?.liveUrl && (
                              <a
                                href={project.links.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-md hover:bg-surface-subtle text-foreground-muted hover:text-foreground transition-colors"
                                title="Live Application"
                              >
                                <ExternalLink className="w-4 h-4 text-primary" />
                              </a>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Interactive 3D Project Blueprint Modal (Zero backdrop-blur over WebGL) */}
      {active3DProject && (() => {
        const modalAtmo = getProjectAtmosphere(active3DProject.projectAtmosphere, active3DProject.slug);
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
            onClick={() => setActive3DProject(null)}
          >
            <div
              className="w-full max-w-4xl rounded-2xl border border-border bg-surface p-4 sm:p-6 space-y-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-3">
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider" style={{ color: modalAtmo.accent }}>
                    {active3DProject.projectType} · Interactive 3D Project Architecture
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mt-0.5">
                    {active3DProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActive3DProject(null)}
                  className="p-2 rounded-lg bg-surface-subtle hover:bg-border text-foreground cursor-pointer transition-colors"
                  aria-label="Close 3D modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ProjectBlueprint3D
                projectName={active3DProject.name}
                projectType={active3DProject.projectType}
                accentHex={modalAtmo.accent}
                coverImage={active3DProject.media?.coverImage}
                myRole={active3DProject.myRole}
                frontendTechs={active3DProject.technologies?.frontend || []}
                backendTechs={active3DProject.technologies?.backend || []}
                databaseTechs={active3DProject.technologies?.database || []}
                infraTechs={active3DProject.technologies?.infrastructure || []}
                className="h-[360px] sm:h-[440px]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs font-mono">
                <span className="text-foreground-muted">
                  Role: <strong className="text-foreground">{active3DProject.myRole}</strong>
                </span>
                <Link
                  href={`/projects/${active3DProject.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold"
                >
                  <span>Open Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
