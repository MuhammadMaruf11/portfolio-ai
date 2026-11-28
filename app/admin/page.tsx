import React from 'react';
import Link from 'next/link';
import {
  BarChart3,
  Briefcase,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  ExternalLink,
  FolderTree,
  Image as ImageIcon,
  Mail,
  MessageSquare,
  PlusCircle,
  Settings,
  Sparkles,
  User,
} from 'lucide-react';
import { getCMSData } from '@/lib/cms/store';
import { AdminLayout } from '@/components/admin/AdminLayout';

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const data = await getCMSData();
  const unreadMessages = data.messages.filter((m) => m.status === 'unread').length;
  const publishedProjects = data.projects.filter((p) => p.status === 'published').length;
  const featuredProjects = data.projects.filter((p) => p.featured).length;

  return (
    <AdminLayout>
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white uppercase">
              CMS Content Engine Overview
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              Welcome, Muhammad Maruf. Manage your portfolio data, case studies, technologies, and messages.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/projects/new"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-100 hover:bg-white text-neutral-950 text-xs font-semibold tracking-tight transition-colors shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Project</span>
            </Link>
          </div>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/70 space-y-2">
            <div className="flex items-center justify-between text-neutral-400">
              <span className="text-xs font-mono uppercase">Total Projects</span>
              <FolderTree className="w-4 h-4 text-neutral-300" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {data.projects.length}
            </div>
            <div className="text-[11px] text-neutral-500 font-mono">
              {publishedProjects} Published • {featuredProjects} Featured
            </div>
          </div>

          <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/70 space-y-2">
            <div className="flex items-center justify-between text-neutral-400">
              <span className="text-xs font-mono uppercase">Inquiries</span>
              <Mail className="w-4 h-4 text-neutral-300" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {data.messages.length}
            </div>
            <div className="text-[11px] font-mono">
              {unreadMessages > 0 ? (
                <span className="text-amber-400 font-semibold">{unreadMessages} Unread</span>
              ) : (
                <span className="text-neutral-500">Inbox all caught up</span>
              )}
            </div>
          </div>

          <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/70 space-y-2">
            <div className="flex items-center justify-between text-neutral-400">
              <span className="text-xs font-mono uppercase">Technologies</span>
              <Cpu className="w-4 h-4 text-neutral-300" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {data.technologies.length}
            </div>
            <div className="text-[11px] text-neutral-500 font-mono">
              Across Frontend, Backend & Infra
            </div>
          </div>

          <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/70 space-y-2">
            <div className="flex items-center justify-between text-neutral-400">
              <span className="text-xs font-mono uppercase">Experience</span>
              <Briefcase className="w-4 h-4 text-neutral-300" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {data.experience.length}
            </div>
            <div className="text-[11px] text-neutral-500 font-mono">
              3+ Years Professional Tenure
            </div>
          </div>
        </div>

        {/* Quick Management Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link
            href="/admin/projects"
            className="p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900 text-xs font-mono text-neutral-300 hover:text-white transition-colors flex items-center justify-between"
          >
            <span>Manage Projects ({data.projects.length})</span>
            <span>→</span>
          </Link>

          <Link
            href="/admin/messages"
            className="p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900 text-xs font-mono text-neutral-300 hover:text-white transition-colors flex items-center justify-between"
          >
            <span>Inbound Messages ({data.messages.length})</span>
            <span>→</span>
          </Link>

          <Link
            href="/admin/media"
            className="p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900 text-xs font-mono text-neutral-300 hover:text-white transition-colors flex items-center justify-between"
          >
            <span>Media Library</span>
            <span>→</span>
          </Link>

          <Link
            href="/admin/profile"
            className="p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900 text-xs font-mono text-neutral-300 hover:text-white transition-colors flex items-center justify-between"
          >
            <span>Profile & Bio Settings</span>
            <span>→</span>
          </Link>
        </div>

        {/* Two-Column Detail: Recent Inquiries + Recent Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Recent Inbound Messages */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider font-mono text-neutral-300">
                Recent Inbound Inquiries
              </h2>
              <Link href="/admin/messages" className="text-xs font-mono text-neutral-500 hover:text-neutral-300">
                View All
              </Link>
            </div>

            <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 divide-y divide-neutral-800/80 overflow-hidden">
              {data.messages.length === 0 ? (
                <div className="p-8 text-center text-xs text-neutral-500">
                  No inquiries received yet. Contact form is live on the public site.
                </div>
              ) : (
                data.messages.slice(0, 4).map((msg) => (
                  <div key={msg.id} className="p-4 space-y-1.5 hover:bg-neutral-800/40 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        {msg.status === 'unread' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                        )}
                        <span>{msg.name}</span>
                      </span>
                      <span className="text-[10px] font-mono text-neutral-500">
                        {new Date(msg.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-neutral-300">
                      {msg.subject}
                    </div>
                    <p className="text-xs text-neutral-400 line-clamp-2">
                      {msg.message}
                    </p>
                    <div className="text-[11px] font-mono text-neutral-500 pt-1">
                      {msg.email}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Projects Preview */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider font-mono text-neutral-300">
                Recent Project Catalog
              </h2>
              <Link href="/admin/projects" className="text-xs font-mono text-neutral-500 hover:text-neutral-300">
                Manage All
              </Link>
            </div>

            <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 divide-y divide-neutral-800/80 overflow-hidden">
              {data.projects.slice(0, 5).map((project) => (
                <div
                  key={project.id}
                  className="p-4 flex items-center justify-between gap-3 hover:bg-neutral-800/40 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/projects/${project.id}`}
                        className="text-xs font-bold text-white hover:underline truncate"
                      >
                        {project.name}
                      </Link>
                      {project.featured && (
                        <span className="px-1.5 py-0.2 rounded bg-amber-950 border border-amber-800/80 text-[9px] font-mono text-amber-400">
                          FEATURED
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-neutral-400 truncate">
                      {project.shortDescription}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 font-mono text-xs">
                    <Link
                      href={`/admin/projects/${project.id}`}
                      className="px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-[11px]"
                    >
                      Edit
                    </Link>
                    <Link
                      href={`/projects/${project.slug}`}
                      target="_blank"
                      className="p-1 rounded text-neutral-400 hover:text-white"
                      title="Preview Page"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Database / Storage Status Banner */}
        <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-neutral-400">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-400" />
            <span>Persistence Engine: Local JSON Store (/data/cms-data.json)</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Persistence Status: Active</span>
            <Link href="/admin/settings" className="hover:text-white underline">
              Settings & Reset
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
