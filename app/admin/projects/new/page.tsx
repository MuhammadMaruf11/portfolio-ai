import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ProjectForm } from '@/components/admin/ProjectForm';

export default function NewProjectPage() {
  return (
    <AdminLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <ProjectForm isNew={true} />
      </div>
    </AdminLayout>
  );
}
