import React from 'react';
import { getSettings } from '@/lib/cms/store';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { SettingsClient } from '@/components/admin/SettingsClient';

export const revalidate = 0;

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <AdminLayout>
      <SettingsClient initialSettings={settings} />
    </AdminLayout>
  );
}
