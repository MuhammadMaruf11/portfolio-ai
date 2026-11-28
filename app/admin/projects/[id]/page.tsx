import React from 'react';
import { notFound } from 'next/navigation';
import { getProjectById } from '@/lib/cms/store';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ProjectForm } from '@/components/admin/ProjectForm';

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
}

export const revalidate = 0;

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <ProjectForm initialData={project} isNew={false} />
      </div>
    </AdminLayout>
  );
}
