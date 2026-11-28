import React from 'react';
import { getProfile } from '@/lib/cms/store';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ProfileEditorClient } from '@/components/admin/ProfileEditorClient';

export const revalidate = 0;

export default async function AdminProfilePage() {
  const profile = await getProfile();

  return (
    <AdminLayout>
      <ProfileEditorClient initialProfile={profile} />
    </AdminLayout>
  );
}
