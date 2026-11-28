import React from 'react';
import { getProjects } from '@/lib/cms/store';
import { WorkArchiveClient } from '@/components/work/WorkArchiveClient';

export const revalidate = 0;

export const metadata = {
  title: 'Selected Work & Architecture Archive | Muhammad Maruf',
  description:
    'Comprehensive catalog of production web applications, full-stack systems, Next.js architectures, and React Native mobile projects by Muhammad Maruf.',
};

export default async function WorkPage() {
  const projects = await getProjects({ onlyPublished: true });

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-28 border-b border-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Refined Editorial Header */}
        <div className="space-y-4 pb-10 border-b border-border">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-mono text-foreground-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>Curated Portfolio Archive</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            Selected Work & Systems
          </h1>
          <p className="text-base text-foreground-muted max-w-2xl leading-relaxed">
            A comprehensive catalog of production web applications, multi-tenant enterprise platforms, and client software engineered over 3+ years. Filter by architecture or search by technology stack.
          </p>
        </div>

        {/* Interactive Client Component */}
        <WorkArchiveClient initialProjects={projects} />
      </div>
    </div>
  );
}
