'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Github, Layers, UserCheck } from 'lucide-react';
import { Project } from '@/lib/cms/types';

interface FeaturedShowcaseProps {
  projects: Project[];
}

export function FeaturedShowcase({ projects }: FeaturedShowcaseProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!projects || projects.length === 0) return null;

  const currentProject = projects[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="featured-projects-showcase" className="py-20 md:py-28 border-b border-neutral-900 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-neutral-900 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-neutral-100"></span>
              <span>Selected Work Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase">
              Interactive Flagship Systems
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl">
              In-depth architectural case studies across multi-tenant SaaS, ERP platforms, Redis-locked booking systems, and AI agent platforms.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-neutral-500 mr-2">
              0{currentIndex + 1} / 0{projects.length}
            </span>
            <button
              onClick={handlePrev}
              id="featured-prev-btn"
              className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              id="featured-next-btn"
              className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors"
              aria-label="Next project"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Project Deck Carousel */}
        <div className="pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Visual Media Column */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900 group">
                <Image
                  src={currentProject.media.coverImage}
                  alt={currentProject.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                  priority
                />
                <div className="absolute inset-0 bg-neutral-950/20" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded bg-neutral-950/90 backdrop-blur-sm border border-neutral-800 text-xs font-mono text-neutral-200">
                      {currentProject.projectType}
                    </span>
                    {currentProject.client && (
                      <span className="px-2.5 py-1 rounded bg-neutral-950/90 backdrop-blur-sm border border-neutral-800 text-xs font-mono text-neutral-400">
                        {currentProject.client}
                      </span>
                    )}
                  </div>
                  <span className="px-2.5 py-1 rounded bg-neutral-950/90 backdrop-blur-sm border border-neutral-800 text-xs font-mono text-neutral-300">
                    {currentProject.industry || 'Web Application'}
                  </span>
                </div>

                {/* Direct quick action overlays */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  {currentProject.links.liveUrl && (
                    <a
                      href={currentProject.links.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-neutral-950/90 hover:bg-neutral-900 text-neutral-200 hover:text-white border border-neutral-800 text-xs font-medium flex items-center gap-1.5 transition-colors"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {currentProject.links.githubUrl && (
                    <a
                      href={currentProject.links.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-neutral-950/90 hover:bg-neutral-900 text-neutral-200 hover:text-white border border-neutral-800 text-xs transition-colors"
                      title="View Source on GitHub"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Thumbnails indicator */}
              <div className="flex items-center gap-3 pt-4 overflow-x-auto pb-2">
                {projects.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`text-left px-3 py-2 rounded-lg border text-xs font-mono transition-all shrink-0 ${
                      idx === currentIndex
                        ? 'bg-neutral-900 border-neutral-600 text-white font-semibold'
                        : 'bg-neutral-950 border-neutral-900 text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    0{idx + 1}. {p.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Storytelling & Contribution Column */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                  <span className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800">
                    {currentProject.startDate} {currentProject.endDate ? `— ${currentProject.endDate}` : ''}
                  </span>
                  <span>•</span>
                  <span>{currentProject.myRole}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {currentProject.name}
                </h3>

                <p className="text-sm text-neutral-300 leading-relaxed">
                  {currentProject.shortDescription}
                </p>

                {/* Honest & Transparent Contribution Breakdown */}
                <div className="p-4 rounded-lg bg-neutral-900/80 border border-neutral-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
                    <UserCheck className="w-4 h-4 text-emerald-400" />
                    <span className="font-semibold uppercase tracking-wider">My Specific Contribution</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {currentProject.personalContribution.overview}
                  </p>
                  {currentProject.personalContribution.frontend && (
                    <div className="text-[11px] text-neutral-400 pt-1 border-t border-neutral-800/80">
                      <strong className="text-neutral-300">Frontend:</strong> {currentProject.personalContribution.frontend}
                    </div>
                  )}
                  {currentProject.personalContribution.backend && (
                    <div className="text-[11px] text-neutral-400">
                      <strong className="text-neutral-300">Backend:</strong> {currentProject.personalContribution.backend}
                    </div>
                  )}
                </div>

                {/* Technologies used */}
                <div className="space-y-2">
                  <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                    Technologies
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentProject.technologies.frontend.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {currentProject.technologies.backend.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-neutral-900/50 border border-neutral-800 text-[11px] font-mono text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {currentProject.technologies.database.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-neutral-900/40 border border-neutral-800 text-[11px] font-mono text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Detail Page CTA */}
              <div className="pt-4 border-t border-neutral-900 flex items-center justify-between">
                <Link
                  href={`/projects/${currentProject.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-100 hover:bg-white text-neutral-950 font-semibold text-xs tracking-tight transition-all duration-200"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
                  {currentProject.links.liveUrl && (
                    <a
                      href={currentProject.links.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white flex items-center gap-1"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {currentProject.links.githubUrl && (
                    <a
                      href={currentProject.links.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white flex items-center gap-1"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
