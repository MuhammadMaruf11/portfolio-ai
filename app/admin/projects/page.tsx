import React from 'react';
import { getProjects } from '@/lib/cms/store';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ProjectListClient } from '@/components/admin/ProjectListClient';

export const revalidate = 0;

export default async function AdminProjectsPage() {
  const projects = await getProjects();

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="space-y-1 pb-4 border-b border-neutral-800">
          <h1 className="text-xl font-bold tracking-tight text-white uppercase font-mono">
            Project Inventory & Case Studies
          </h1>
          <p className="text-xs text-neutral-400">
            Publish, edit, feature, and manage detailed engineering breakdowns for all portfolio projects.
          </p>
        </div>

        <ProjectListClient initialProjects={projects} />
      </div>
    </AdminLayout>
  );
}
