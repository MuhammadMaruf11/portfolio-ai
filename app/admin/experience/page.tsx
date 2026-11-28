import React from 'react';
import { getExperience } from '@/lib/cms/store';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ExperienceEditorClient } from '@/components/admin/ExperienceEditorClient';

export const revalidate = 0;

export default async function AdminExperiencePage() {
  const experience = await getExperience();

  return (
    <AdminLayout>
      <ExperienceEditorClient initialExperience={experience} />
    </AdminLayout>
  );
}
