import React from 'react';
import { getMessages } from '@/lib/cms/store';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { MessagesManagerClient } from '@/components/admin/MessagesManagerClient';

export const revalidate = 0;

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return (
    <AdminLayout>
      <MessagesManagerClient initialMessages={messages} />
    </AdminLayout>
  );
}
