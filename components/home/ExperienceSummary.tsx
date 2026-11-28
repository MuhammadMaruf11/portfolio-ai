'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { ArrowRight, Briefcase, CheckCircle2, ExternalLink } from 'lucide-react';
import { Experience } from '@/lib/cms/types';

interface ExperienceSummaryProps {
  experience: Experience[];
}

export function ExperienceSummary({ experience }: ExperienceSummaryProps) {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="career-summary-section"
      className="py-24 md:py-32 border-b border-border bg-background text-foreground transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 gap-6 border-b border-border">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-mono text-foreground-muted">
              <Briefcase className="w-3.5 h-3.5 text-primary" />
              <span>Career Record</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Work History & Experience
            </h2>
            <p className="text-base text-foreground-muted max-w-xl leading-relaxed">
              Proven track record delivering scalable client-side architectures, ERP backends, and multi-tenant enterprise applications.
            </p>
          </div>

          <Link
            href="/experience"
            className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface hover:bg-surface-subtle border border-border text-foreground text-xs font-mono font-bold tracking-tight transition-all duration-200 shadow-2xs self-start md:self-end"
          >
            <span>View Complete Career History</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Timeline Container with Animated Vertical Progress Spine */}
        <div ref={timelineRef} className="relative md:pl-8">
          {/* Background Static Rail + Scroll-Driven Active Spine */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-2.5 top-2 bottom-2 w-0.5 bg-border rounded-full overflow-hidden"
          >
            {!shouldReduceMotion && (
              <motion.div
                className="w-full h-full bg-gradient-to-b from-sky-500 via-indigo-500 to-emerald-400 origin-top"
                style={{ scaleY }}
              />
            )}
          </div>

          <div className="space-y-6">
            {experience.map((item, index) => {
              const uniqueTechs = Array.from(new Set(item.technologies || []));

              return (
                <motion.div
                  key={item.id || `exp-${index}`}
                  initial={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 0, y: 24, rotateX: 6 }
                  }
                  whileInView={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 1, y: 0, rotateX: 0 }
                  }
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(index * 0.08, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformPerspective: 1000 }}
                  className="relative p-5 sm:p-8 rounded-2xl border border-border bg-surface hover:border-foreground-muted/40 transition-colors duration-300 shadow-2xs space-y-4 hover:shadow-md"
                >
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className="hidden md:flex absolute -left-[30px] top-9 w-3.5 h-3.5 rounded-full bg-surface border-2 border-primary shadow-xs"
                  />

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-border">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <h3 className="text-lg sm:text-xl font-bold text-foreground tracking-tight uppercase">
                          {item.role}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-surface-subtle border border-border text-foreground text-[10px] sm:text-[11px] font-mono font-semibold">
                          {item.employmentType}
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-foreground-muted mt-1.5 flex flex-wrap items-center gap-2">
                        <span className="text-foreground">{item.company}</span>
                        {item.companyUrl && (
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-accent hover:underline transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <span className="text-foreground-subtle">•</span>
                        <span className="text-foreground-subtle font-normal">{item.location}</span>
                      </div>
                    </div>

                    <div className="text-xs font-mono text-foreground font-bold px-3 py-1.5 rounded-lg bg-surface-subtle border border-border shrink-0 self-start lg:self-center">
                      {item.startDate} — {item.endDate}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm text-foreground-muted leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {(item.responsibilities || []).slice(0, 3).map((resp, rIdx) => (
                        <li
                          key={`resp-${item.id}-${rIdx}`}
                          className="flex items-start gap-2.5 text-xs text-foreground-muted leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {uniqueTechs.map((t, tIdx) => (
                        <span
                          key={`exp-tech-${item.id}-${t}-${tIdx}`}
                          className="px-2.5 py-1 rounded-lg bg-surface-subtle border border-border text-[11px] font-mono text-foreground-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
