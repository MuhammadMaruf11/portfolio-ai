'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  CheckCircle2,
  Terminal,
  Box,
  Image as ImageIcon,
} from 'lucide-react';
import { Project } from '@/lib/cms/types';
import { getProjectAtmosphere } from '@/lib/theme/atmospheres';
import { ShowcaseTunnelCanvas } from '@/components/three/ShowcaseTunnelCanvas';
import { Tilt3DCard } from '@/components/motion/Tilt3DCard';
import { ProjectBlueprint3D } from '@/components/three/ProjectBlueprint3D';

interface HorizontalProjectStoryProps {
  projects: Project[];
}

export function HorizontalProjectStory({ projects }: HorizontalProjectStoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const [blueprintIndex, setBlueprintIndex] = useState<number | null>(null);

  const showcaseProjects = projects.slice(0, 6);
  const focusedProject =
    showcaseProjects[activeProjectIndex] || showcaseProjects[mobileActiveIndex] || showcaseProjects[0];
  const focusedAtmosphere = focusedProject
    ? getProjectAtmosphere(focusedProject.projectAtmosphere, focusedProject.slug)
    : null;
  const activeAccentHex = focusedAtmosphere?.accent || '#38bdf8';

  // Desktop GSAP Horizontal Pinned Scroll + 3D Perspective Depth Interpolation
  useEffect(() => {
    if (typeof window === 'undefined' || showcaseProjects.length === 0) return;

    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const track = trackRef.current;
    const progressBar = progressBarRef.current;
    if (!container || !track) return;

    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalPanels = showcaseProjects.length;
    const panelEls = Array.from(track.querySelectorAll<HTMLElement>('.desk-story-panel'));

    const tween = gsap.to(track, {
      xPercent: -((totalPanels - 1) / totalPanels) * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: () => `+=${container.offsetWidth * 2.2}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          if (progressBar) {
            progressBar.style.transform = `scaleX(${Math.max(0.04, progress)})`;
          }

          const index = Math.min(Math.floor(progress * totalPanels), totalPanels - 1);
          setActiveProjectIndex(index);

          if (!prefersReduced && panelEls.length > 0) {
            const floatIdx = progress * (totalPanels - 1);
            panelEls.forEach((panel, idx) => {
              const dist = idx - floatIdx;
              const clamped = Math.max(-1, Math.min(1, dist));
              const absDist = Math.abs(clamped);
              const scale = 1 - absDist * 0.065;
              const rotY = clamped * -7.5;
              const opacity = 1 - absDist * 0.35;
              panel.style.transform = `perspective(1200px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
              panel.style.opacity = opacity.toFixed(3);
            });
          }
        },
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === container) st.kill();
      });
    };
  }, [showcaseProjects.length]);

  // Mobile horizontal scroll listener to update active index indicator
  const handleMobileScroll = () => {
    if (!mobileScrollRef.current) return;
    const { scrollLeft, offsetWidth } = mobileScrollRef.current;
    if (offsetWidth > 0) {
      const newIndex = Math.round(scrollLeft / (offsetWidth * 0.85));
      setMobileActiveIndex(Math.max(0, Math.min(newIndex, showcaseProjects.length - 1)));
    }
  };

  const scrollToMobileProject = (index: number) => {
    if (!mobileScrollRef.current) return;
    const cards = mobileScrollRef.current.querySelectorAll('.mobile-project-card');
    if (cards[index]) {
      cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      setMobileActiveIndex(index);
    }
  };

  return (
    <section
      id="horizontal-project-story"
      ref={containerRef}
      className="relative bg-[#0F1218] dark:bg-[#090B0F] text-[#F8FAFC] border-y border-[#202636] overflow-hidden"
    >
      {/* Dynamic Three.js Twin Helix + Nebula + Shards 3D Tunnel synchronized with focused project */}
      <ShowcaseTunnelCanvas accentHex={activeAccentHex} className="z-0 opacity-95" />
      {/* Top Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#202636] relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-2">
            Selected Systems in Focus
          </h2>
        </div>

        {/* Counter Badge */}
        <div className="flex items-center justify-between sm:justify-end gap-3 text-xs font-mono text-slate-400">
          <span className="hidden sm:inline">Curated production architectures</span>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white shadow-2xs">
            <span className="text-sky-400 font-bold">
              0
              <span className="hidden lg:inline">{activeProjectIndex + 1}</span>
              <span className="inline lg:hidden">{mobileActiveIndex + 1}</span>
            </span>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">0{showcaseProjects.length}</span>
          </div>
        </div>

        {/* Desktop Scrub Progress Line */}
        <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 origin-left transition-transform duration-75"
            style={{ transform: 'scaleX(0.08)' }}
          />
        </div>
      </div>

      {/* ========================================================= */}
      {/* 1. MOBILE/TABLET VIEW: Touch-Friendly Snap Carousel (< lg) */}
      {/* ========================================================= */}
      <div className="block lg:hidden py-8 relative z-10">
        <div
          ref={mobileScrollRef}
          onScroll={handleMobileScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none px-4 sm:px-6 pb-4"
        >
          {showcaseProjects.map((project, index) => {
            const atmosphere = getProjectAtmosphere(project.projectAtmosphere, project.slug);
            const uniqueTechs = Array.from(
              new Set([
                ...(project.technologies?.frontend || []).slice(0, 3),
                ...(project.technologies?.backend || []).slice(0, 2),
              ])
            );

            return (
              <div
                key={`mobile-story-${project.id || index}`}
                className="mobile-project-card w-[86vw] sm:w-[460px] shrink-0 snap-center rounded-2xl bg-[#141824] border border-[#2B3448] overflow-hidden flex flex-col justify-between shadow-xl"
              >
                {/* Media Banner or Interactive 3D Project Blueprint */}
                {blueprintIndex === index ? (
                  <div className="relative w-full">
                    <ProjectBlueprint3D
                      projectName={project.name}
                      projectType={project.projectType}
                      accentHex={atmosphere.accent}
                      coverImage={project.media.coverImage}
                      myRole={project.myRole}
                      frontendTechs={project.technologies?.frontend || []}
                      backendTechs={project.technologies?.backend || []}
                      databaseTechs={project.technologies?.database || []}
                      infraTechs={project.technologies?.infrastructure || []}
                      className="h-[280px] rounded-none border-0 border-b border-[#2B3448]"
                    />
                    <button
                      type="button"
                      onClick={() => setBlueprintIndex(null)}
                      className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-neutral-950/90 border border-white/20 text-[10px] font-mono text-white cursor-pointer"
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>Photo</span>
                    </button>
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] w-full bg-[#0A0C10] overflow-hidden">
                    <Image
                      src={project.media.coverImage}
                      alt={project.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold shadow-md ${atmosphere.badgeClass}`}
                      >
                        {project.projectType}
                      </span>
                      <button
                        type="button"
                        onClick={() => setBlueprintIndex(index)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-neutral-950/90 border border-white/20 text-[10px] font-mono font-bold text-sky-300 cursor-pointer"
                      >
                        <Box className="w-3 h-3" />
                        <span>3D Model</span>
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-300 z-10">
                      <span className="flex items-center gap-1.5 text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{project.myRole}</span>
                      </span>
                      <span className="text-slate-400 font-semibold">0{index + 1} of 0{showcaseProjects.length}</span>
                    </div>
                  </div>
                )}

                {/* Content Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-wider text-sky-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                      <span>{atmosphere.label}</span>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-white uppercase">
                      {project.name}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                      {project.tagline || project.shortDescription?.replace(/<[^>]*>?/gm, '')}
                    </p>
                  </div>

                  {/* Core engineering solution snippet */}
                  <div className="p-3 rounded-xl bg-[#0F121A] border border-[#232B3E] space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 uppercase">
                      <Terminal className="w-3 h-3 text-sky-400" />
                      <span>Architecture Highlight</span>
                    </div>
                    <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed font-mono">
                      {project.problemSolutionOutcome?.solution?.replace(/<[^>]*>?/gm, '') ||
                        'Engineered resilient full-stack application with Next.js App Router and optimized API caching.'}
                    </p>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1">
                    {uniqueTechs.map((tech, tIdx) => (
                      <span
                        key={`m-tech-${project.id}-${tech}-${tIdx}`}
                        className="px-2 py-0.5 rounded-md bg-[#1B202D] border border-[#2B3448] text-[10px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-[#232B3E] flex items-center justify-between gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs font-mono tracking-tight shadow-sm active:scale-98 transition-transform"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    {project.links?.liveUrl && (
                      <a
                        href={project.links.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-[#1B202D] hover:bg-[#252D3F] border border-[#2B3448] text-white transition-colors"
                        title="Live Site"
                      >
                        <ExternalLink className="w-4 h-4 text-sky-400" />
                      </a>
                    )}

                    {project.links?.githubUrl && (
                      <a
                        href={project.links.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-[#1B202D] hover:bg-[#252D3F] border border-[#2B3448] text-white transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Swipe Pagination & Controls */}
        <div className="mt-4 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {showcaseProjects.map((_, dotIdx) => (
              <button
                key={`dot-${dotIdx}`}
                onClick={() => scrollToMobileProject(dotIdx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  mobileActiveIndex === dotIdx
                    ? 'w-6 bg-sky-400'
                    : 'w-2 bg-slate-700 hover:bg-slate-500'
                }`}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToMobileProject(Math.max(0, mobileActiveIndex - 1))}
              disabled={mobileActiveIndex === 0}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-white disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-transform"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToMobileProject(Math.min(showcaseProjects.length - 1, mobileActiveIndex + 1))}
              disabled={mobileActiveIndex === showcaseProjects.length - 1}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-white disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-transform"
              aria-label="Next project"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. DESKTOP VIEW: GSAP Pinned Horizontal Story Deck (>= lg) */}
      {/* ========================================================= */}
      <div className="hidden lg:block overflow-hidden py-16 relative z-10">
        <div
          ref={trackRef}
          className="flex lg:flex-nowrap gap-8 px-8 w-[600%]"
          style={{ width: `${showcaseProjects.length * 100}vw` }}
        >
          {showcaseProjects.map((project, index) => {
            const atmosphere = getProjectAtmosphere(project.projectAtmosphere, project.slug);
            const uniqueTechs = Array.from(
              new Set([
                ...(project.technologies?.frontend || []).slice(0, 4),
                ...(project.technologies?.backend || []).slice(0, 3),
                ...(project.technologies?.database || []).slice(0, 2),
              ])
            );

            return (
              <div
                key={`desk-story-${project.id || index}`}
                className="desk-story-panel will-change-transform w-screen max-w-[100vw] shrink-0 px-12 flex items-center"
              >
                <div className="max-w-7xl mx-auto w-full grid grid-cols-12 gap-14 items-center">
                  {/* Left Column: Visual Media with Interactive 3D Pointer Tilt OR Explodable 3D Project Model */}
                  <div className="col-span-7 flex flex-col space-y-3">
                    {blueprintIndex === index ? (
                      <ProjectBlueprint3D
                        projectName={project.name}
                        projectType={project.projectType}
                        accentHex={atmosphere.accent}
                        coverImage={project.media.coverImage}
                        myRole={project.myRole}
                        frontendTechs={project.technologies?.frontend || []}
                        backendTechs={project.technologies?.backend || []}
                        databaseTechs={project.technologies?.database || []}
                        infraTechs={project.technologies?.infrastructure || []}
                        className="h-[420px]"
                      />
                    ) : (
                      <Tilt3DCard
                        intensity={6.5}
                        glareColor={`${atmosphere.accent}36`}
                        className="rounded-2xl"
                      >
                        <div
                          className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#2B3448] bg-[#0A0C10] shadow-2xl group transition-all duration-300"
                          style={{
                            boxShadow: `0 24px 50px -12px ${atmosphere.accent}35`,
                          }}
                        >
                          <Image
                            src={project.media.coverImage}
                            alt={project.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                            priority={index === 0}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

                          {/* Top Badges */}
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-mono font-bold shadow-md ${atmosphere.badgeClass}`}
                            >
                              {project.projectType}
                            </span>
                            {project.client && (
                              <span className="px-3 py-1 rounded-full bg-[#141822]/95 border border-[#2B3448] text-xs font-mono text-[#E2E8F0]">
                                Client: {project.client}
                              </span>
                            )}
                          </div>

                          {/* Bottom Info bar */}
                          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-xl bg-[#141822]/95 border border-[#2B3448] text-xs font-mono text-[#CBD5E1]">
                            <span className="flex items-center gap-1.5 text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Production Verified</span>
                            </span>
                            <span className="text-slate-300 font-medium">Role: {project.myRole}</span>
                          </div>
                        </div>
                      </Tilt3DCard>
                    )}

                    {/* Quick View Switcher: Screenshot vs Interactive 3D Project Architecture Model */}
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[11px] font-mono text-slate-400">
                        {blueprintIndex === index
                          ? 'Interactive 3D Stack Model · Drag to orbit or Explode layers'
                          : 'Switch to inspect project architecture in interactive 3D'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setBlueprintIndex((prev) => (prev === index ? null : index))}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                          blueprintIndex === index
                            ? 'bg-sky-500 text-neutral-950 border-sky-400 font-bold'
                            : 'bg-[#181D28] hover:bg-[#222938] text-slate-200 border-[#2B3448]'
                        }`}
                      >
                        {blueprintIndex === index ? (
                          <>
                            <ImageIcon className="w-3.5 h-3.5" />
                            <span>View Screenshot</span>
                          </>
                        ) : (
                          <>
                            <Box className="w-3.5 h-3.5 text-sky-400" />
                            <span>Inspect 3D Model</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Architecture Specs */}
                  <div className="col-span-5 space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: atmosphere.accent }}
                        />
                        <span style={{ color: atmosphere.accent }}>
                          FLAGSHIP SYSTEM 0{index + 1} • {atmosphere.label}
                        </span>
                      </div>
                      <h3 className="text-4xl xl:text-5xl font-bold tracking-tight text-white uppercase leading-tight">
                        {project.name}
                      </h3>
                      <p className="text-base text-[#CBD5E1] leading-relaxed">
                        {project.tagline || project.shortDescription?.replace(/<[^>]*>?/gm, '')}
                      </p>
                    </div>

                    {/* Key Technical Challenge & Solution highlight */}
                    <div className="p-4 rounded-xl bg-[#151923] border border-[#2B3448] space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8] uppercase">
                        <Terminal className="w-3.5 h-3.5 text-sky-400" />
                        <span>Core Engineering Focus</span>
                      </div>
                      <p className="text-xs text-[#E2E8F0] leading-relaxed font-mono">
                        {project.problemSolutionOutcome?.solution?.replace(/<[^>]*>?/gm, '') ||
                          'Architected responsive frontend with Next.js App Router, optimistic mutations, and resilient backend query optimization.'}
                      </p>
                    </div>

                    {/* Deduplicated Technologies */}
                    <div className="space-y-2">
                      <div className="text-xs font-mono text-[#94A3B8] uppercase tracking-wider">
                        Verified Technologies
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {uniqueTechs.map((tech, tIdx) => (
                          <span
                            key={`desk-tech-${project.id}-${tech}-${tIdx}`}
                            className="px-2.5 py-1 rounded-md bg-[#1B202D] border border-[#2B3448] text-xs font-mono text-[#CBD5E1] hover:border-slate-400 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs font-mono tracking-tight transition-all duration-200 shadow-md hover:shadow-lg active:scale-98"
                      >
                        <span>Inspect Case Study</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      {project.links?.liveUrl && (
                        <a
                          href={project.links.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#181D28] hover:bg-[#202736] border border-[#2B3448] text-white text-xs font-mono transition-colors"
                        >
                          <span>Live Site</span>
                          <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                        </a>
                      )}

                      {project.links?.githubUrl && (
                        <a
                          href={project.links.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-3 rounded-xl bg-[#181D28] hover:bg-[#202736] border border-[#2B3448] text-white transition-colors"
                          title="View Source on GitHub"
                        >
                          <Github className="w-4 h-4" />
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
