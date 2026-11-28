import React from 'react';
import { getEducation } from '@/lib/cms/store';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { EducationEditorClient } from '@/components/admin/EducationEditorClient';

export const revalidate = 0;

export default async function AdminEducationPage() {
  const education = await getEducation();

  return (
    <AdminLayout>
      <EducationEditorClient initialEducation={education} />
    </AdminLayout>
  );
}
