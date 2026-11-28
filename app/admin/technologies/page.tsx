import React from 'react';
import { getTechnologies } from '@/lib/cms/store';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { TechnologiesEditorClient } from '@/components/admin/TechnologiesEditorClient';

export const revalidate = 0;

export default async function AdminTechnologiesPage() {
  const technologies = await getTechnologies();

  return (
    <AdminLayout>
      <TechnologiesEditorClient initialTechnologies={technologies} />
    </AdminLayout>
  );
}
