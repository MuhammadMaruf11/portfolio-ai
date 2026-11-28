'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Layers,
  Server,
  Database,
  Zap,
  Workflow,
  Cloud,
} from 'lucide-react';
import { Technology } from '@/lib/cms/types';
import { EngineeringTopology3D } from '@/components/three/EngineeringTopology3D';
import { TechStackModels3D } from '@/components/three/TechStackModels3D';

interface EngineeringArchitectureMapProps {
  technologies?: Technology[];
}

interface StackDomain {
  id: string;
  title: string;
  roleBadge: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  technologies: {
    name: string;
    level: 'Proficient' | 'Familiar';
    role: string;
  }[];
  keyCapabilities: string[];
}

const STACK_DOMAINS: StackDomain[] = [
  {
    id: 'frontend',
    title: 'Frontend Architecture & UI',
    roleBadge: 'Primary Specialization',
    icon: Layers,
    description:
      'Component-driven architecture, optimistic client mutations, sub-second First Contentful Paint, fluid typography, and pixel-accurate design implementations.',
    technologies: [
      { name: 'React 19 / 18', level: 'Proficient', role: 'Concurrent features, custom hooks, Virtual DOM tuning' },
      { name: 'Next.js 15 (App Router)', level: 'Proficient', role: 'Server Components, streaming SSR, API routes' },
      { name: 'TypeScript', level: 'Proficient', role: 'Strict typing, zero-any policy, generic schemas' },
      { name: 'Tailwind CSS v4', level: 'Proficient', role: 'Fluid design systems, responsive layouts, CSS tokens' },
      { name: 'TanStack Query', level: 'Proficient', role: 'Server-state hydration, caching, background polling' },
      { name: 'Zustand', level: 'Proficient', role: 'Lightweight reactive client state and store slices' },
      { name: 'Three.js / Motion / GSAP', level: 'Proficient', role: 'Real-time WebGL 3D scenes & fluid spring micro-interactions' },
    ],
    keyCapabilities: [
      'Sub-second FCP & Hydration',
      'Strict Null Checks & Schemas',
      'Responsive Fluid Layouts',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & API Engineering',
    roleBadge: 'Full-Stack Services',
    icon: Server,
    description:
      'Engineered and integrated 350+ production API endpoints. RESTful contracts, modular NestJS services, middleware pipelines, and robust JWT/RBAC security guards.',
    technologies: [
      { name: 'Node.js', level: 'Proficient', role: 'Asynchronous event-loop, streams, buffer management' },
      { name: 'Express.js', level: 'Proficient', role: 'Middleware pipelines, routing, custom error handlers' },
      { name: 'NestJS', level: 'Proficient', role: 'Modular microservices, dependency injection, DTOs' },
      { name: 'REST & GraphQL APIs', level: 'Proficient', role: 'Structured payloads, cursor pagination, filtering' },
      { name: 'Auth & RBAC', level: 'Proficient', role: 'JWT session tokens, refresh rotation, role matrices' },
      { name: 'WebSockets', level: 'Proficient', role: 'Real-time bidirectional event streaming' },
    ],
    keyCapabilities: [
      '350+ Production Endpoints',
      'Multi-Tenant Role Access Control',
      'Predictable Payload Design',
    ],
  },
  {
    id: 'database',
    title: 'Data Modeling & Persistence',
    roleBadge: 'Relational & Document',
    icon: Database,
    description:
      'Database schemas designed for ACID compliance, referential integrity, indexed queries, distributed Redis caching, and zero N+1 bottlenecks.',
    technologies: [
      { name: 'PostgreSQL', level: 'Proficient', role: 'Complex joins, relational constraints, ACID transactions' },
      { name: 'Prisma ORM', level: 'Proficient', role: 'Type-safe database client, schema migrations, seeders' },
      { name: 'MongoDB / Mongoose', level: 'Proficient', role: 'Flexible document schemas, aggregation pipelines' },
      { name: 'Redis Cache', level: 'Proficient', role: 'Distributed session locks, key expiry, fast memory reads' },
      { name: 'SQLite', level: 'Proficient', role: 'Embedded storage, local staging, schema testing' },
    ],
    keyCapabilities: [
      'Zero N+1 Query Bottlenecks',
      'ACID Compliant Transactions',
      'Distributed Session Caching',
    ],
  },
  {
    id: 'devops_mobile',
    title: 'DevOps, Cloud & Mobile',
    roleBadge: 'Deployment & Native',
    icon: Cloud,
    description:
      'Containerized deployments, automated CI/CD pipelines, secure media transformations, and cross-platform native iOS/Android mobile apps.',
    technologies: [
      { name: 'Docker', level: 'Proficient', role: 'Multi-stage production containers, Docker Compose' },
      { name: 'GitHub Actions / CI/CD', level: 'Proficient', role: 'Automated test runners, build gates, lint audits' },
      { name: 'Linux / Nginx', level: 'Proficient', role: 'Reverse proxying, process management, log auditing' },
      { name: 'Cloudinary CDN', level: 'Proficient', role: 'Secure image transformations, asset pipelines' },
      { name: 'React Native & Expo', level: 'Proficient', role: 'Cross-platform mobile apps, native gestures, EAS builds' },
    ],
    keyCapabilities: [
      'Reproducible Docker Runtimes',
      'Automated Build & Lint Gates',
      'Unified Web & Mobile Sync',
    ],
  },
];

export function EngineeringArchitectureMap({ technologies: _technologies }: EngineeringArchitectureMapProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<string>('all');

  const displayedDomains =
    activeTab === 'all'
      ? STACK_DOMAINS
      : STACK_DOMAINS.filter((domain) => domain.id === activeTab);

  return (
    <section
      id="engineering-architecture-map"
      className="py-20 md:py-28 bg-background text-foreground border-b border-border transition-colors duration-300 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-mono text-foreground-muted shadow-2xs">
              <Workflow className="w-3.5 h-3.5 text-primary" />
              <span>Full-Stack Engineering Stack</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Technical Architecture & Stack
            </h2>
            <p className="text-base text-foreground-muted max-w-2xl leading-relaxed">
              Production-tested technologies organized into four core engineering pillars. Interact with the 3D stack topology or filter pillars below.
            </p>
          </div>

          {/* Segmented Filter Controls with Motion spring indicator */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-surface-subtle border border-border text-xs font-mono self-start md:self-end overflow-x-auto shadow-2xs max-w-full scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`relative px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer whitespace-nowrap ${
                activeTab === 'all'
                  ? 'text-white dark:text-neutral-950 font-bold'
                  : 'text-foreground-muted hover:text-foreground'
              }`}
            >
              {activeTab === 'all' && (
                <motion.span
                  layoutId="archMapActiveTab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-neutral-900 dark:bg-white shadow-xs"
                />
              )}
              <span className="relative z-10">All Pillars ({STACK_DOMAINS.length})</span>
            </button>
            {STACK_DOMAINS.map((domain) => {
              const isSelected = activeTab === domain.id;
              return (
                <button
                  type="button"
                  key={`tab-${domain.id}`}
                  onClick={() => setActiveTab(domain.id)}
                  className={`relative px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'text-white dark:text-neutral-950 font-bold'
                      : 'text-foreground-muted hover:text-foreground'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="archMapActiveTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-neutral-900 dark:bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{domain.title.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dual Interactive Three.js 3D Stage: Full-Stack Topology + Bespoke Tech Hardware Models */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
          <EngineeringTopology3D
            activeDomain={activeTab}
            onSelectDomain={(domainId) => setActiveTab(domainId)}
          />
          <TechStackModels3D
            activeDomain={activeTab}
            onSelectDomain={(domainId) => setActiveTab(domainId)}
          />
        </div>

        {/* High-Level Architectural Flow Strip */}
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-border/80 text-xs font-mono text-foreground-muted">
            <span className="flex items-center gap-2 font-bold text-foreground">
              <Zap className="w-4 h-4 text-primary" />
              <span>SYSTEM DATA & EXECUTION LIFECYCLE</span>
            </span>
            <span className="hidden sm:inline text-foreground-subtle">
              Predictable client-to-storage transaction flow
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
            {[
              {
                step: '01 · CLIENT LAYER',
                title: 'React 19 & Next.js 15',
                desc: 'Streaming SSR, client state hydration, zero-bundle Server Components.',
              },
              {
                step: '02 · GATEWAY & AUTH',
                title: 'Edge & Security Guards',
                desc: 'JWT token rotation, RBAC permission matrices, request rate-limiting.',
              },
              {
                step: '03 · DOMAIN SERVICES',
                title: 'Node.js / NestJS',
                desc: 'Decoupled microservices, REST/GraphQL APIs, WebSocket sync.',
              },
              {
                step: '04 · PERSISTENCE',
                title: 'PostgreSQL & Redis',
                desc: 'ACID transactions, Prisma migrations, and fast in-memory caching.',
              },
            ].map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="p-3.5 rounded-xl bg-surface-subtle border border-border/60 space-y-1"
              >
                <div className="text-[11px] font-mono text-primary font-bold">{stage.step}</div>
                <div className="text-sm font-bold text-foreground">{stage.title}</div>
                <p className="text-xs text-foreground-muted leading-relaxed">{stage.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2-Column / 4-Pillar Grid with Staggered Reveal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {displayedDomains.map((domain, idx) => {
            const DomainIcon = domain.icon;
            return (
              <motion.div
                key={domain.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6 shadow-xs hover:border-foreground/20 transition-colors duration-200"
              >
                {/* Pillar Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-surface-subtle border border-border flex items-center justify-center text-primary shrink-0 shadow-2xs">
                      <DomainIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground">
                        {domain.title}
                      </h3>
                      <p className="text-xs font-mono text-foreground-muted">
                        {domain.roleBadge}
                      </p>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex px-2.5 py-1 rounded-md bg-surface-subtle border border-border text-[11px] font-mono text-foreground-subtle">
                    {domain.technologies.length} Technologies
                  </span>
                </div>

                {/* Narrative Summary */}
                <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
                  {domain.description}
                </p>

                {/* Clean Technology List */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <div className="text-[11px] font-mono text-foreground-subtle uppercase tracking-wider font-semibold">
                    Core Tooling & Production Roles
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {domain.technologies.map((tech) => (
                      <div
                        key={tech.name}
                        className="p-2.5 rounded-xl bg-surface-subtle border border-border/80 hover:border-border transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-foreground group-hover:text-primary transition-colors">
                            {tech.name}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        </div>
                        <p className="text-[11px] text-foreground-muted mt-1 leading-snug line-clamp-1">
                          {tech.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Capabilities */}
                <div className="pt-3 border-t border-border/70 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono text-foreground-subtle">Guarantees:</span>
                  {domain.keyCapabilities.map((cap) => (
                    <span
                      key={cap}
                      className="px-2.5 py-0.5 rounded-full bg-surface-subtle border border-border text-[11px] font-mono text-foreground-muted"
                    >
                      ✓ {cap}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
