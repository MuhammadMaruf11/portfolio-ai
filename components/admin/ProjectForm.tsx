'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FolderTree,
  Image as ImageIcon,
  Layers,
  Loader2,
  Plus,
  Save,
  Trash2,
  UserCheck,
  FileText,
  Bookmark,
  Share2,
  Sparkles,
} from 'lucide-react';
import { Project, ProjectType, ProjectStatus, ProjectVisibility } from '@/lib/cms/types';
import { RichTextEditor } from '@/components/ui/RichTextEditor';
import { ProjectMediaManager } from '@/components/admin/ProjectMediaManager';

interface ProjectFormProps {
  initialData?: Project;
  isNew?: boolean;
}

type TabKey =
  | 'overview'
  | 'classification'
  | 'contribution'
  | 'caseStudy'
  | 'technologies'
  | 'media'
  | 'technical'
  | 'links';

export function ProjectForm({ initialData, isNew = false }: ProjectFormProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Form State
  const [formData, setFormData] = useState<Partial<Project>>(
    initialData || {
      name: '',
      slug: '',
      tagline: '',
      shortDescription: '',
      longDescription: '',
      projectType: 'Full Stack',
      categories: ['Full Stack', 'Web Application'],
      status: 'published',
      visibility: 'public',
      featured: false,
      starred: false,
      priority: 10,
      sortOrder: 1,
      client: '',
      industry: '',
      myRole: 'Lead Frontend / Full-Stack Engineer',
      personalContribution: {
        overview: '',
        frontend: '',
        backend: '',
        architecture: '',
      },
      problemSolutionOutcome: {
        problem: '',
        solution: '',
        outcome: '',
        metrics: [],
      },
      technologies: {
        frontend: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'],
        backend: ['Node.js', 'Express.js'],
        database: ['PostgreSQL'],
        infrastructure: ['Docker'],
        other: [],
      },
      links: {
        liveUrl: '',
        githubUrl: '',
        adminUrl: '',
        demoUrl: '',
      },
      media: {
        coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
        gallery: [],
      },
      technicalDetails: {
        architectureOverview: '',
        folderStructure: '',
        technicalDecisions: [],
        codeSnippets: [],
      },
      seo: {
        title: '',
        description: '',
      },
      startDate: '2024',
      endDate: 'Present',
    }
  );

  const handleSlugAuto = (name: string) => {
    if (isNew || !formData.slug) {
      const generated = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      setFormData((prev) => ({ ...prev, name, slug: generated }));
    } else {
      setFormData((prev) => ({ ...prev, name }));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    setErrorMessage('');

    try {
      const url = isNew ? '/api/cms/projects' : `/api/cms/projects/${formData.id}`;
      const method = isNew ? 'POST' : 'PUT';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to save project');
      }

      setSaveSuccess(true);
      router.refresh();
      if (isNew) {
        const saved = await res.json();
        router.push(`/admin/projects/${saved.id}`);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while saving.');
    } finally {
      setSaving(false);
    }
  };

  const handleCommaArrayChange = (value: string, callback: (items: string[]) => void) => {
    const items = value.split(',').map((s) => s.trim()).filter(Boolean);
    callback(items);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-5xl pb-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/projects"
            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
              {isNew ? 'New Case Study' : `Editing: ${formData.name || 'Project'}`}
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              {formData.name || (isNew ? 'Create New Project' : 'Untitled Project')}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!isNew && formData.slug && (
            <Link
              href={`/projects/${formData.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 text-xs font-mono transition-colors"
            >
              <span>Public View</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-neutral-100 hover:bg-white text-neutral-950 text-xs font-semibold tracking-tight transition-colors shadow-sm disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>{isNew ? 'Create Project' : 'Save Changes'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Status Notifications */}
      {saveSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Project saved and synced successfully to CMS store!</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-900 text-red-300 text-xs font-mono">
          {errorMessage}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-neutral-900 border border-neutral-800 overflow-x-auto">
        {[
          { key: 'overview', label: 'Overview', icon: FileText },
          { key: 'classification', label: 'Metadata & Dates', icon: Layers },
          { key: 'contribution', label: 'My Contribution', icon: UserCheck },
          { key: 'caseStudy', label: 'Problem & Solution', icon: Bookmark },
          { key: 'technologies', label: 'Stack & Matrix', icon: Cpu },
          { key: 'media', label: 'Media & Gallery', icon: ImageIcon },
          { key: 'technical', label: 'Architecture & Code', icon: FolderTree },
          { key: 'links', label: 'Links & SEO', icon: Share2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key as TabKey)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono tracking-tight transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-neutral-800 text-white font-semibold shadow-sm'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW & RICH TEXT DESCRIPTIONS */}
      {activeTab === 'overview' && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Project Name *</label>
              <input
                type="text"
                required
                value={formData.name || ''}
                onChange={(e) => handleSlugAuto(e.target.value)}
                placeholder="e.g. DocPulse Health Cloud"
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">URL Slug *</label>
              <input
                type="text"
                required
                value={formData.slug || ''}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="e.g. docpulse-health-cloud"
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Tagline / Subheading</label>
            <input
              type="text"
              value={formData.tagline || ''}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              placeholder="e.g. Next-Generation Telemedicine & Electronic Health Records"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>

          {/* Short Description with Rich Text */}
          <div className="space-y-1.5">
            <RichTextEditor
              label="Short Description (Rich Text — Used on Homepage, Cards & Highlights) *"
              value={formData.shortDescription || ''}
              onChange={(html) => setFormData({ ...formData, shortDescription: html })}
              placeholder="Concise overview of what this project achieves..."
              minHeight="100px"
            />
          </div>

          {/* Long Description with Rich Text */}
          <div className="space-y-1.5">
            <RichTextEditor
              label="Long Description (Rich Text — Deep Technical Case Study on /projects/[slug]) *"
              value={formData.longDescription || ''}
              onChange={(html) => setFormData({ ...formData, longDescription: html })}
              placeholder="Detailed case study breakdown, business context, architectural reasoning..."
              minHeight="180px"
            />
          </div>
        </div>
      )}

      {/* TAB 2: CLASSIFICATION & METADATA */}
      {activeTab === 'classification' && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Project Type</label>
              <select
                value={formData.projectType || 'Full Stack'}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value as ProjectType })}
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
              >
                <option value="Full Stack">Full Stack</option>
                <option value="Frontend">Frontend</option>
                <option value="Web Application">Web Application</option>
                <option value="Mobile Application">Mobile Application</option>
                <option value="Website">Website</option>
                <option value="SaaS">SaaS</option>
                <option value="AI System">AI System</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Dashboard">Dashboard</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Status</label>
              <select
                value={formData.status || 'published'}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as ProjectStatus })}
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Visibility</label>
              <select
                value={formData.visibility || 'public'}
                onChange={(e) => setFormData({ ...formData, visibility: e.target.value as ProjectVisibility })}
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="confidential">Confidential</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Client / Company</label>
              <input
                type="text"
                value={formData.client || ''}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                placeholder="e.g. HealthTech Global or Stealth Enterprise"
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Industry / Domain</label>
              <input
                type="text"
                value={formData.industry || ''}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                placeholder="e.g. Healthcare & Telemedicine"
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Start Date / Year</label>
              <input
                type="text"
                value={formData.startDate || ''}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                placeholder="e.g. 2024"
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">End Date / Duration</label>
              <input
                type="text"
                value={formData.endDate || ''}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                placeholder="e.g. Present (6 months)"
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Categories (comma-separated)</label>
            <input
              type="text"
              value={(formData.categories || []).join(', ')}
              onChange={(e) =>
                handleCommaArrayChange(e.target.value, (categories) =>
                  setFormData({ ...formData, categories })
                )
              }
              placeholder="e.g. Full Stack, Healthcare, SaaS, Next.js"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>

          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-neutral-300">
              <input
                type="checkbox"
                checked={formData.featured || false}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="rounded border-neutral-800 text-amber-400 focus:ring-0 bg-neutral-950"
              />
              <span>Featured on Homepage Showcase</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-neutral-300">
              <input
                type="checkbox"
                checked={formData.starred || false}
                onChange={(e) => setFormData({ ...formData, starred: e.target.checked })}
                className="rounded border-neutral-800 text-amber-400 focus:ring-0 bg-neutral-950"
              />
              <span>Starred Highlight</span>
            </label>
          </div>
        </div>
      )}

      {/* TAB 3: CONTRIBUTION (RECRUITER FOCUS) */}
      {activeTab === 'contribution' && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">My Role Title</label>
            <input
              type="text"
              value={formData.myRole || ''}
              onChange={(e) => setFormData({ ...formData, myRole: e.target.value })}
              placeholder="e.g. Lead Frontend Engineer & System Architect"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>

          {/* Contribution Overview Rich Text */}
          <RichTextEditor
            label="Contribution Overview (Rich Text — Clear Summary for Hiring Managers)"
            value={formData.personalContribution?.overview || ''}
            onChange={(html) =>
              setFormData({
                ...formData,
                personalContribution: {
                  ...formData.personalContribution!,
                  overview: html,
                },
              })
            }
            placeholder="Summary of specific technical scope and responsibilities..."
            minHeight="100px"
          />

          {/* Frontend Contribution Rich Text */}
          <RichTextEditor
            label="Frontend Engineering Contribution (Rich Text)"
            value={formData.personalContribution?.frontend || ''}
            onChange={(html) =>
              setFormData({
                ...formData,
                personalContribution: {
                  ...formData.personalContribution!,
                  frontend: html,
                },
              })
            }
            placeholder="Design systems, interactive canvas, state architecture, responsive UX..."
            minHeight="120px"
          />

          {/* Backend Contribution Rich Text */}
          <RichTextEditor
            label="Backend & API Contribution (Rich Text)"
            value={formData.personalContribution?.backend || ''}
            onChange={(html) =>
              setFormData({
                ...formData,
                personalContribution: {
                  ...formData.personalContribution!,
                  backend: html,
                },
              })
            }
            placeholder="REST/GraphQL endpoints, database queries, caching, authentication..."
            minHeight="120px"
          />

          {/* Architecture Contribution Rich Text */}
          <RichTextEditor
            label="Architecture Insight (Rich Text)"
            value={formData.personalContribution?.architecture || ''}
            onChange={(html) =>
              setFormData({
                ...formData,
                personalContribution: {
                  ...formData.personalContribution!,
                  architecture: html,
                },
              })
            }
            placeholder="High-level architecture decisions, caching patterns, resilient error handling..."
            minHeight="100px"
          />
        </div>
      )}

      {/* TAB 4: CASE STUDY (PROBLEM / SOLUTION / OUTCOME) */}
      {activeTab === 'caseStudy' && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
          <RichTextEditor
            label="The Problem (Rich Text)"
            value={formData.problemSolutionOutcome?.problem || ''}
            onChange={(html) =>
              setFormData({
                ...formData,
                problemSolutionOutcome: {
                  ...formData.problemSolutionOutcome!,
                  problem: html,
                },
              })
            }
            placeholder="Describe the operational bottleneck, business challenge, or user problem..."
            minHeight="140px"
          />

          <RichTextEditor
            label="The Technical Solution (Rich Text)"
            value={formData.problemSolutionOutcome?.solution || ''}
            onChange={(html) =>
              setFormData({
                ...formData,
                problemSolutionOutcome: {
                  ...formData.problemSolutionOutcome!,
                  solution: html,
                },
              })
            }
            placeholder="How you architected and implemented the technical solution..."
            minHeight="140px"
          />

          <RichTextEditor
            label="Outcome & Measurable Impact (Rich Text)"
            value={formData.problemSolutionOutcome?.outcome || ''}
            onChange={(html) =>
              setFormData({
                ...formData,
                problemSolutionOutcome: {
                  ...formData.problemSolutionOutcome!,
                  outcome: html,
                },
              })
            }
            placeholder="Factual results: latency reduction, user adoption, reliability gains..."
            minHeight="120px"
          />

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">
              Key Metrics & Highlights (comma-separated)
            </label>
            <input
              type="text"
              value={(formData.problemSolutionOutcome?.metrics || []).join(', ')}
              onChange={(e) =>
                handleCommaArrayChange(e.target.value, (metrics) =>
                  setFormData({
                    ...formData,
                    problemSolutionOutcome: {
                      ...formData.problemSolutionOutcome!,
                      metrics,
                    },
                  })
                )
              }
              placeholder="e.g. 99.9% Uptime, 40% faster page loads, 25k+ Active Users"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>
        </div>
      )}

      {/* TAB 5: TECHNOLOGIES & STACK MATRIX */}
      {activeTab === 'technologies' && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Frontend Stack (comma-separated)</label>
            <input
              type="text"
              value={(formData.technologies?.frontend || []).join(', ')}
              onChange={(e) =>
                handleCommaArrayChange(e.target.value, (items) =>
                  setFormData({
                    ...formData,
                    technologies: { ...formData.technologies!, frontend: items },
                  })
                )
              }
              placeholder="e.g. Next.js, React, TypeScript, Tailwind CSS, GSAP"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Backend Stack (comma-separated)</label>
            <input
              type="text"
              value={(formData.technologies?.backend || []).join(', ')}
              onChange={(e) =>
                handleCommaArrayChange(e.target.value, (items) =>
                  setFormData({
                    ...formData,
                    technologies: { ...formData.technologies!, backend: items },
                  })
                )
              }
              placeholder="e.g. Node.js, Express, NestJS, REST API"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Database & Caching (comma-separated)</label>
            <input
              type="text"
              value={(formData.technologies?.database || []).join(', ')}
              onChange={(e) =>
                handleCommaArrayChange(e.target.value, (items) =>
                  setFormData({
                    ...formData,
                    technologies: { ...formData.technologies!, database: items },
                  })
                )
              }
              placeholder="e.g. PostgreSQL, Redis, Prisma, MongoDB"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Infrastructure & DevOps (comma-separated)</label>
            <input
              type="text"
              value={(formData.technologies?.infrastructure || []).join(', ')}
              onChange={(e) =>
                handleCommaArrayChange(e.target.value, (items) =>
                  setFormData({
                    ...formData,
                    technologies: { ...formData.technologies!, infrastructure: items },
                  })
                )
              }
              placeholder="e.g. Docker, Cloud Run, Nginx, GitHub Actions"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
            />
          </div>
        </div>
      )}

      {/* TAB 6: MEDIA GALLERY & CLOUDINARY ASSETS */}
      {activeTab === 'media' && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
          <ProjectMediaManager
            coverImage={formData.media?.coverImage || ''}
            coverPublicId={formData.media?.coverPublicId}
            gallery={formData.media?.gallery || []}
            onChange={({ coverImage, coverPublicId, gallery }) =>
              setFormData({
                ...formData,
                media: {
                  ...formData.media!,
                  coverImage,
                  coverPublicId,
                  gallery,
                },
              })
            }
          />

          <div className="pt-6 border-t border-neutral-800 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300">
              Interactive Video Showcase (Optional)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-400">Video Embed URL</label>
                <input
                  type="url"
                  value={formData.media?.videoUrl || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      media: { ...formData.media!, videoUrl: e.target.value },
                    })
                  }
                  placeholder="https://www.youtube.com/embed/... or Vimeo link"
                  className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-400">Video Type</label>
                <select
                  value={formData.media?.videoType || 'youtube'}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      media: { ...formData.media!, videoType: e.target.value as any },
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
                >
                  <option value="youtube">YouTube</option>
                  <option value="vimeo">Vimeo</option>
                  <option value="direct">Direct MP4 URL</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: TECHNICAL ARCHITECTURE & DECISIONS */}
      {activeTab === 'technical' && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
          <RichTextEditor
            label="Technical Decisions & Trade-offs (Rich Text)"
            value={formData.technicalDetails?.architectureOverview || ''}
            onChange={(html) =>
              setFormData({
                ...formData,
                technicalDetails: {
                  ...formData.technicalDetails!,
                  architectureOverview: html,
                },
              })
            }
            placeholder="Detail why certain architectural patterns, state stores, or DB queries were selected..."
            minHeight="140px"
          />

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">
              Folder Structure / Directory Tree
            </label>
            <textarea
              rows={8}
              value={formData.technicalDetails?.folderStructure || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  technicalDetails: {
                    ...formData.technicalDetails!,
                    folderStructure: e.target.value,
                  },
                })
              }
              placeholder={`src/\n├── components/\n├── app/\n├── lib/\n└── types/`}
              className="w-full p-3.5 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono focus:outline-none focus:border-neutral-600 leading-relaxed resize-y"
            />
          </div>
        </div>
      )}

      {/* TAB 8: LINKS & SEO */}
      {activeTab === 'links' && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Live Application URL</label>
              <input
                type="url"
                value={formData.links?.liveUrl || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    links: { ...formData.links!, liveUrl: e.target.value },
                  })
                }
                placeholder="https://..."
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">GitHub Repository URL</label>
              <input
                type="url"
                value={formData.links?.githubUrl || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    links: { ...formData.links!, githubUrl: e.target.value },
                  })
                }
                placeholder="https://github.com/..."
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Demo / Admin Portal URL</label>
              <input
                type="url"
                value={formData.links?.demoUrl || formData.links?.adminUrl || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    links: { ...formData.links!, demoUrl: e.target.value, adminUrl: e.target.value },
                  })
                }
                placeholder="https://demo..."
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">SEO Custom Title</label>
              <input
                type="text"
                value={formData.seo?.title || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    seo: { ...formData.seo, title: e.target.value },
                  })
                }
                placeholder="Case Study | Muhammad Maruf"
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">SEO Meta Description</label>
            <textarea
              rows={3}
              value={formData.seo?.description || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  seo: { ...formData.seo, description: e.target.value },
                })
              }
              placeholder="Search engine summary for this case study..."
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600 resize-none leading-relaxed"
            />
          </div>
        </div>
      )}
    </form>
  );
}
