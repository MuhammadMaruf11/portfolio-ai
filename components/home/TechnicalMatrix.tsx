'use client';

import React, { useState } from 'react';
import { Terminal, Cpu, Database, Server, Smartphone, Wrench, ShieldAlert } from 'lucide-react';
import { Technology } from '@/lib/cms/types';

interface TechnicalMatrixProps {
  technologies: Technology[];
}

export function TechnicalMatrix({ technologies }: TechnicalMatrixProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { key: 'all', label: 'All Disciplines', icon: Terminal },
    { key: 'frontend', label: 'Frontend Architecture', icon: Cpu },
    { key: 'backend', label: 'Backend & APIs', icon: Server },
    { key: 'database', label: 'Databases & ORMs', icon: Database },
    { key: 'mobile', label: 'Mobile (React Native)', icon: Smartphone },
    { key: 'ai_agentic', label: 'AI & Agentic Workflows', icon: Cpu },
    { key: 'infrastructure', label: 'Infra, Queues & Tools', icon: Wrench },
  ];

  const filtered = technologies.filter((t) => {
    if (selectedCategory === 'all') return true;
    return t.category === selectedCategory;
  });

  return (
    <section id="tech-matrix-section" className="py-20 md:py-28 border-b border-neutral-900 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-neutral-400"></span>
              <span>Engineering Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase">
              Technical Architecture & Stack
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl">
              Grounded in 3+ years of building real-world enterprise web systems, high-concurrency reservation mechanisms, and responsive user interfaces.
            </p>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 border-b border-neutral-900 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-all shrink-0 flex items-center gap-2 ${
                  isActive
                    ? 'bg-neutral-100 text-neutral-950 font-bold shadow-sm'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-10">
          {filtered.map((tech) => (
            <div
              key={tech.id}
              className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-900 transition-colors space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white tracking-tight">
                    {tech.name}
                  </h3>
                  <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
                    {tech.category.replace('_', ' ')}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    tech.proficiency === 'Proficient'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/80'
                      : 'bg-neutral-800 text-neutral-400'
                  }`}
                >
                  {tech.proficiency}
                </span>
              </div>

              {tech.description && (
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {tech.description}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Technical Positioning Statement */}
        <div className="mt-12 p-6 rounded-xl border border-neutral-800 bg-neutral-900/40 text-neutral-300 text-xs sm:text-sm leading-relaxed space-y-2">
          <div className="font-mono text-xs text-neutral-400 uppercase tracking-wider font-semibold">
            Architectural Summary
          </div>
          <p>
            My engineering identity balances frontend craftsmanship (rendering optimization, design-system fidelity, state synchronization) with backend utility. While my strongest execution centers on React, Next.js, and TypeScript, I routinely deploy Node.js microservices, design PostgreSQL & MongoDB schemas with Prisma, manage Redis locks, and configure containerized production droplets.
          </p>
        </div>
      </div>
    </section>
  );
}
