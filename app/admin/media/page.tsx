import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { MediaLibraryClient } from '@/components/admin/MediaLibraryClient';

export default function AdminMediaPage() {
  return (
    <AdminLayout>
      <MediaLibraryClient />
    </AdminLayout>
  );
}
