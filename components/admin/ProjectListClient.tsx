'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowUpDown,
  ExternalLink,
  FolderTree,
  Loader2,
  Pencil,
  PlusCircle,
  Search,
  Star,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { Project, ProjectStatus } from '@/lib/cms/types';

interface ProjectListClientProps {
  initialProjects: Project[];
}

export function ProjectListClient({ initialProjects }: ProjectListClientProps) {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filtered = projects.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      p.name.toLowerCase().includes(q) ||
      p.projectType.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.client?.toLowerCase().includes(q)
    );
  });

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/cms/projects/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');

      setProjects((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
    } catch (e) {
      alert('Error deleting project. Please verify permissions.');
      console.error(e);
    } finally {
      setDeletingId(null);
    }
  };

  const toggleFeatured = async (project: Project) => {
    try {
      const updated = { ...project, featured: !project.featured };
      const res = await fetch(`/api/cms/projects/${project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Failed to toggle featured status');

      setProjects((prev) => prev.map((p) => (p.id === project.id ? updated : p)));
      router.refresh();
    } catch (e) {
      alert('Failed to update project status.');
    }
  };

  const toggleStatus = async (project: Project) => {
    try {
      const newStatus: ProjectStatus = project.status === 'published' ? 'draft' : 'published';
      const updated: Project = { ...project, status: newStatus };
      const res = await fetch(`/api/cms/projects/${project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Failed to toggle status');

      setProjects((prev) => prev.map((p) => (p.id === project.id ? updated : p)));
      router.refresh();
    } catch (e) {
      alert('Failed to update publication status.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top action row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-100 text-xs placeholder:text-neutral-500 focus:outline-none focus:border-neutral-600"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-neutral-500">
            {filtered.length} of {projects.length} Total
          </span>
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-100 hover:bg-white text-neutral-950 text-xs font-semibold tracking-tight transition-colors shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create Project</span>
          </Link>
        </div>
      </div>

      {/* Projects Table */}
      <div className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-900/60">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-neutral-800 bg-neutral-950/80 font-mono text-neutral-400 uppercase tracking-wider">
            <tr>
              <th className="py-3 px-4">Project</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">My Role</th>
              <th className="py-3 px-4 text-center">Featured</th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800/80 text-neutral-300">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-neutral-500">
                  No projects found matching criteria.
                </td>
              </tr>
            ) : (
              filtered.map((project) => (
                <tr key={project.id} className="hover:bg-neutral-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-white">
                    <div className="space-y-0.5">
                      <Link
                        href={`/admin/projects/${project.id}`}
                        className="hover:underline flex items-center gap-1.5 font-bold"
                      >
                        <span>{project.name}</span>
                      </Link>
                      <div className="text-[11px] font-mono text-neutral-500 font-normal truncate max-w-xs">
                        /{project.slug} {project.client ? `• ${project.client}` : ''}
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-mono text-neutral-400">
                    <span className="px-2 py-0.5 rounded bg-neutral-950 border border-neutral-800 text-[11px]">
                      {project.projectType}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-neutral-300 text-xs">
                    {project.myRole}
                  </td>

                  {/* Featured toggle */}
                  <td className="py-3.5 px-4 text-center">
                    <button
                      onClick={() => toggleFeatured(project)}
                      className={`p-1.5 rounded transition-colors ${
                        project.featured
                          ? 'text-amber-400 hover:text-amber-300 bg-amber-950/40'
                          : 'text-neutral-600 hover:text-neutral-400'
                      }`}
                      title={project.featured ? 'Featured on home' : 'Click to feature on home'}
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  </td>

                  {/* Status Toggle */}
                  <td className="py-3.5 px-4 text-center">
                    <button
                      onClick={() => toggleStatus(project)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-colors ${
                        project.status === 'published'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/80'
                          : 'bg-neutral-800 text-neutral-400'
                      }`}
                    >
                      {project.status.toUpperCase()}
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2 font-mono">
                      <Link
                        href={`/projects/${project.slug}`}
                        target="_blank"
                        className="p-1.5 rounded hover:bg-neutral-800 text-neutral-400 hover:text-white"
                        title="View Live Page"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>

                      <Link
                        href={`/admin/projects/${project.id}`}
                        className="p-1.5 rounded hover:bg-neutral-800 text-neutral-300 hover:text-white"
                        title="Edit Project"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={() => handleDelete(project.id, project.name)}
                        disabled={deletingId === project.id}
                        className="p-1.5 rounded hover:bg-red-950/50 text-neutral-400 hover:text-red-400 disabled:opacity-50"
                        title="Delete Project"
                      >
                        {deletingId === project.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
