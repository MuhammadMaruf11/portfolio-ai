import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  FolderTree,
  Github,
  Layers,
  Server,
  Terminal,
  UserCheck,
  Video,
  Bookmark,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getProjectBySlug, getProjects } from '@/lib/cms/store';
import { RichTextRenderer } from '@/components/ui/RichTextRenderer';
import { ProjectGalleryShowcase } from '@/components/work/ProjectGalleryShowcase';
import { getProjectAtmosphere } from '@/lib/theme/atmospheres';
import { ProjectBlueprint3D } from '@/components/three/ProjectBlueprint3D';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 0;

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Not Found | Muhammad Maruf' };
  }

  const coverImage = project.media?.coverImage || project.thumbnailImage?.url || project.images?.[0]?.url || '/logo.svg';

  return {
    title: `${project.name} — Technical Case Study | Muhammad Maruf`,
    description: project.shortDescription?.replace(/<[^>]*>?/gm, '') || `${project.name} case study`,
    openGraph: {
      title: `${project.name} — Technical Architecture | Muhammad Maruf`,
      description: project.shortDescription?.replace(/<[^>]*>?/gm, ''),
      images: [coverImage],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const atmosphere = getProjectAtmosphere(project.projectAtmosphere, project.slug);

  const allProjects = await getProjects({ onlyPublished: true });
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    currentIndex !== -1 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : allProjects[0] && allProjects[0].slug !== project.slug
      ? allProjects[0]
      : null;

  const nextAtmosphere = nextProject
    ? getProjectAtmosphere(nextProject.projectAtmosphere, nextProject.slug)
    : null;

  // Deduplicate all tech arrays safely
  const frontendTechs: string[] = Array.from(new Set<string>((project.technologies?.frontend || []).map(String)));
  const backendTechs: string[] = Array.from(new Set<string>((project.technologies?.backend || []).map(String)));
  const databaseTechs: string[] = Array.from(new Set<string>((project.technologies?.database || []).map(String)));
  const infraTechs: string[] = Array.from(new Set<string>((project.technologies?.infrastructure || []).map(String)));

  const heroCover = project.media?.coverImage || project.thumbnailImage?.url || project.images?.[0]?.url || '/logo.svg';
  const projectGallery = project.media?.gallery || (project.images || []).map((img, i) => ({
    id: img.id || `img-${i}`,
    url: img.url,
    alt: img.alt || project.name,
    caption: img.caption,
    sortOrder: i,
    type: (img.type || 'screenshot') as any,
  }));

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-32 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-foreground-muted hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span>← Back to Selected Work</span>
          </Link>

          <div className="flex items-center gap-3">
            {project.links?.liveUrl && (
              <a
                href={project.links.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-mono font-bold tracking-tight transition-opacity shadow-xs"
              >
                <span>Live Application</span>
                <ExternalLink className="w-3.5 h-3.5 text-accent" />
              </a>
            )}

            {project.links?.githubUrl && (
              <a
                href={project.links.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-surface hover:bg-surface-subtle border border-border text-foreground text-xs font-mono font-semibold transition-colors shadow-2xs"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Source</span>
              </a>
            )}
          </div>
        </div>

        {/* ========================================================= */}
        {/* SECTION 1: HERO */}
        {/* ========================================================= */}
        <section id="case-study-hero" className="space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono font-bold shadow-2xs ${atmosphere.badgeClass}`}
              >
                {project.projectType}
              </span>
              {project.client && (
                <span className="px-3 py-1 rounded-full bg-surface border border-border text-foreground-muted shadow-2xs">
                  Client: {project.client}
                </span>
              )}
              {project.industry && (
                <span className="text-foreground-subtle">• {project.industry}</span>
              )}
              <span className="text-foreground-subtle">
                • {project.startDate} {project.endDate ? `— ${project.endDate}` : ''}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground uppercase leading-tight">
              {project.name}
            </h1>

            {project.tagline && (
              <p className="text-lg sm:text-xl text-foreground-muted max-w-3xl leading-relaxed">
                {project.tagline}
              </p>
            )}
          </div>

          {/* Large Hero Cover Visual */}
          <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden border border-border bg-[#141720] shadow-md">
            <Image
              src={heroCover}
              alt={project.name}
              fill
              className="object-cover"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-white bg-black/90 p-3.5 rounded-xl border border-white/15">
              <span className="font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Production Build Status: Deployed
              </span>
              <span>
                My Role: <strong style={{ color: atmosphere.accent }}>{project.myRole}</strong>
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 2: PROJECT OVERVIEW */}
        {/* ========================================================= */}
        <section
          id="case-study-overview"
          className="p-8 sm:p-10 rounded-2xl border border-border bg-surface space-y-6 shadow-xs"
        >
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold">
            <Bookmark className="w-4 h-4 text-accent" />
            <span style={{ color: atmosphere.accent }}>01 // Project Architecture & Scope</span>
          </div>

          <div className="text-sm sm:text-base text-foreground leading-relaxed">
            <RichTextRenderer content={project.longDescription || project.shortDescription} />
          </div>

          {project.problemSolutionOutcome?.metrics && project.problemSolutionOutcome.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-border">
              {project.problemSolutionOutcome.metrics.map((metric, idx) => (
                <div
                  key={`metric-${idx}`}
                  className="p-4 rounded-xl bg-surface-subtle border border-border space-y-1"
                >
                  <div className="text-lg sm:text-xl font-bold font-mono text-foreground">
                    {metric.split(' ')[0]}
                  </div>
                  <div className="text-xs text-foreground-muted leading-tight font-mono">
                    {metric.split(' ').slice(1).join(' ') || metric}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ========================================================= */}
        {/* SECTION 3 & 4: PROBLEM & SOLUTION */}
        {/* ========================================================= */}
        <section id="case-study-problem-solution" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Problem */}
          <div className="p-8 rounded-2xl border border-border bg-surface space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-600 dark:text-rose-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400" />
              <span>02 // The Problem & Bottlenecks</span>
            </div>
            <div className="text-sm text-foreground-muted leading-relaxed">
              <RichTextRenderer
                content={
                  project.problemSolutionOutcome?.problem ||
                  'Initial client workflow suffered from high latency and fragmented data stores, causing operational overhead.'
                }
              />
            </div>
          </div>

          {/* Solution */}
          <div className="p-8 rounded-2xl border border-border bg-surface space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              <span>03 // Architectural Solution</span>
            </div>
            <div className="text-sm text-foreground-muted leading-relaxed">
              <RichTextRenderer
                content={
                  project.problemSolutionOutcome?.solution ||
                  'Architected modular services with optimistic state updates, resilient error boundaries, and Redis caching layers.'
                }
              />
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 5: MY CONTRIBUTION (RECRUITER BREAKDOWN) */}
        {/* ========================================================= */}
        <section
          id="case-study-contribution"
          className="p-8 sm:p-10 rounded-2xl border border-border bg-surface space-y-6 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-foreground font-bold">
              <UserCheck className="w-4 h-4 text-accent" />
              <span>04 // My Specific Contribution (Recruiter Breakdown)</span>
            </div>
            <span className="text-xs font-mono text-foreground-muted">
              Role: <strong className="text-foreground">{project.myRole}</strong>
            </span>
          </div>

          {project.personalContribution?.overview && (
            <div className="p-4 rounded-xl bg-surface-subtle border border-border text-sm text-foreground">
              <div className="text-xs font-mono text-foreground-muted mb-1 font-semibold uppercase">
                Executive Summary:
              </div>
              <RichTextRenderer content={project.personalContribution.overview} />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {/* Frontend */}
            <div className="p-5 rounded-xl bg-surface-subtle border border-border space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-foreground font-bold uppercase">
                <Cpu className="w-4 h-4 text-amber-500" />
                <span>Frontend Engineering</span>
              </div>
              <div className="text-xs text-foreground-muted leading-relaxed">
                <RichTextRenderer
                  content={
                    project.personalContribution?.frontend ||
                    'Engineered component tree, responsive layouts, data fetching, and micro-interactions.'
                  }
                />
              </div>
            </div>

            {/* Backend */}
            <div className="p-5 rounded-xl bg-surface-subtle border border-border space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-foreground font-bold uppercase">
                <Server className="w-4 h-4 text-sky-500" />
                <span>Backend & APIs</span>
              </div>
              <div className="text-xs text-foreground-muted leading-relaxed">
                <RichTextRenderer
                  content={
                    project.personalContribution?.backend ||
                    'Implemented REST APIs, validation pipes, JWT authentication, and business logic.'
                  }
                />
              </div>
            </div>

            {/* Database & DevOps */}
            <div className="p-5 rounded-xl bg-surface-subtle border border-border space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-foreground font-bold uppercase">
                <Database className="w-4 h-4 text-purple-500" />
                <span>Database & Deployment</span>
              </div>
              <div className="text-xs text-foreground-muted leading-relaxed">
                <RichTextRenderer
                  content={
                    project.personalContribution?.architecture ||
                    project.personalContribution?.keyLearnings ||
                    'Database schema migrations, query optimization, caching strategies, and CI/CD pipelines.'
                  }
                />
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 6: INTERACTIVE 3D SYSTEM BLUEPRINT & TECH STACK */}
        {/* ========================================================= */}
        <section
          id="case-study-stack"
          className="p-6 sm:p-10 rounded-2xl border border-border bg-surface space-y-6 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent font-bold">
              <Layers className="w-4 h-4" />
              <span>05 // Interactive 3D Blueprint & Technology Stack</span>
            </div>
            <span className="text-xs font-mono text-foreground-muted">
              Drag 360° or Explode Layers to inspect architecture
            </span>
          </div>

          <ProjectBlueprint3D
            projectName={project.name}
            projectType={project.projectType}
            accentHex={atmosphere.accent}
            coverImage={heroCover}
            myRole={project.myRole}
            frontendTechs={frontendTechs}
            backendTechs={backendTechs}
            databaseTechs={databaseTechs}
            infraTechs={infraTechs}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Frontend Stack */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-amber-500" />
                <span>Frontend Layer</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {frontendTechs.map((t) => (
                  <span
                    key={`tech-fe-${t}`}
                    className="px-2.5 py-1 rounded-md bg-surface-subtle border border-border text-xs font-mono text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend Stack */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-sky-500" />
                <span>Backend Services</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {backendTechs.map((t) => (
                  <span
                    key={`tech-be-${t}`}
                    className="px-2.5 py-1 rounded-md bg-surface-subtle border border-border text-xs font-mono text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Database Stack */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-emerald-500" />
                <span>Persistence & Data</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {databaseTechs.map((t) => (
                  <span
                    key={`tech-db-${t}`}
                    className="px-2.5 py-1 rounded-md bg-surface-subtle border border-border text-xs font-mono text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Infrastructure Stack */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-purple-500" />
                <span>DevOps & Runtimes</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {infraTechs.map((t) => (
                  <span
                    key={`tech-infra-${t}`}
                    className="px-2.5 py-1 rounded-md bg-surface-subtle border border-border text-xs font-mono text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 7: INTERACTIVE SCREENSHOT GALLERY */}
        {/* ========================================================= */}
        {projectGallery && projectGallery.length > 0 && (
          <section id="case-study-gallery" className="space-y-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>06 // Visual Proof & System Screenshots</span>
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">
                  Interface & Administrative Galleries
                </h3>
              </div>
              <span className="text-xs font-mono text-foreground-muted">
                {projectGallery.length} High-Res Frames
              </span>
            </div>

            <ProjectGalleryShowcase gallery={projectGallery} projectName={project.name} />
          </section>
        )}

        {/* ========================================================= */}
        {/* SECTION 8: NEXT PROJECT TRANSITION */}
        {/* ========================================================= */}
        {nextProject && (
          <section id="case-study-next-transition" className="pt-8">
            <div className="text-xs font-mono uppercase tracking-wider text-foreground-subtle mb-4">
              Next Case Study in Portfolio
            </div>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group block p-8 sm:p-12 rounded-3xl border border-border hover:border-foreground-muted/40 bg-surface hover:bg-surface-subtle transition-all duration-300 relative overflow-hidden shadow-xs hover:shadow-lg"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: nextAtmosphere?.accent || '#C45F2C' }}
                    />
                    <span style={{ color: nextAtmosphere?.accent || '#C45F2C' }}>
                      {nextProject.projectType}
                    </span>
                    <span className="text-foreground-subtle">• {nextProject.client || 'Enterprise'}</span>
                  </div>
                  <div className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors uppercase">
                    {nextProject.name}
                  </div>
                  <p className="text-xs sm:text-sm text-foreground-muted max-w-xl line-clamp-2">
                    {nextProject.tagline || nextProject.shortDescription?.replace(/<[^>]*>?/gm, '')}
                  </p>
                </div>

                <div className="flex items-center gap-3 text-sm font-mono text-foreground group-hover:translate-x-1 transition-transform shrink-0 font-bold">
                  <span>Read Case Study</span>
                  <ArrowRight className="w-5 h-5 text-accent" />
                </div>
              </div>
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
