'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Mail, MailOpen, Reply, Trash2, User } from 'lucide-react';
import { ContactMessage } from '@/lib/cms/types';

interface MessagesManagerClientProps {
  initialMessages: ContactMessage[];
}

export function MessagesManagerClient({ initialMessages }: MessagesManagerClientProps) {
  const router = useRouter();
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [activeMessage, setActiveMessage] = useState<ContactMessage | null>(
    initialMessages.length > 0 ? initialMessages[0] : null
  );

  const toggleRead = async (msg: ContactMessage) => {
    try {
      const nextStatus: 'read' | 'unread' = msg.status === 'read' ? 'unread' : 'read';
      const updated = { ...msg, status: nextStatus };
      const res = await fetch(`/api/cms/messages/${msg.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (!res.ok) throw new Error('Failed to update message');

      setMessages((prev) => prev.map((m) => (m.id === msg.id ? updated : m)));
      if (activeMessage?.id === msg.id) {
        setActiveMessage(updated);
      }
      router.refresh();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this inquiry?')) return;

    try {
      const res = await fetch(`/api/cms/messages/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete message');

      const next = messages.filter((m) => m.id !== id);
      setMessages(next);
      if (activeMessage?.id === id) {
        setActiveMessage(next.length > 0 ? next[0] : null);
      }
      router.refresh();
    } catch (e) {
      alert('Error deleting message');
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="pb-4 border-b border-neutral-800">
        <h1 className="text-xl font-bold tracking-tight text-white uppercase font-mono">
          Inbound Inquiries & Messages
        </h1>
        <p className="text-xs text-neutral-400">
          Messages received through the portfolio contact form, protected by honeypot spam traps.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="p-12 text-center rounded-xl border border-neutral-800 bg-neutral-900/40 text-neutral-500 text-xs font-mono">
          No inquiries in your inbox yet. Test the contact form on /contact to preview submissions!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Messages List Column */}
          <div className="md:col-span-5 rounded-xl border border-neutral-800 bg-neutral-900/60 divide-y divide-neutral-800/80 overflow-hidden">
            {messages.map((msg) => {
              const isSelected = activeMessage?.id === msg.id;
              return (
                <div
                  key={msg.id}
                  onClick={() => setActiveMessage(msg)}
                  className={`p-4 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-neutral-800/80'
                      : 'hover:bg-neutral-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {msg.status === 'unread' && (
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      )}
                      <span className="text-xs font-bold text-white truncate max-w-[150px]">
                        {msg.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-neutral-500">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-neutral-300 mt-1 truncate">
                    {msg.subject}
                  </div>

                  <p className="text-[11px] text-neutral-400 line-clamp-1 mt-0.5">
                    {msg.message}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Message Detail View Column */}
          <div className="md:col-span-7">
            {activeMessage ? (
              <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-800">
                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-white tracking-tight">
                      {activeMessage.subject}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                      <span className="text-neutral-200 font-medium">{activeMessage.name}</span>
                      <span>•</span>
                      <a
                        href={`mailto:${activeMessage.email}`}
                        className="text-neutral-300 hover:underline"
                      >
                        {activeMessage.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => toggleRead(activeMessage)}
                      className="p-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300"
                      title={activeMessage.status === 'read' ? 'Mark Unread' : 'Mark Read'}
                    >
                      {activeMessage.status === 'read' ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                    </button>

                    <a
                      href={`mailto:${activeMessage.email}?subject=Re: ${encodeURIComponent(activeMessage.subject)}`}
                      className="p-1.5 rounded bg-neutral-100 hover:bg-white text-neutral-950"
                      title="Reply via Email"
                    >
                      <Reply className="w-4 h-4" />
                    </a>

                    <button
                      onClick={() => handleDelete(activeMessage.id)}
                      className="p-1.5 rounded bg-neutral-800 hover:bg-red-950 text-neutral-400 hover:text-red-400"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-xs sm:text-sm text-neutral-200 whitespace-pre-line leading-relaxed bg-neutral-950/60 p-4 rounded-lg border border-neutral-800/80 font-mono">
                  {activeMessage.message}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-neutral-500 pt-2 border-t border-neutral-800/80">
                  <span>Received: {new Date(activeMessage.createdAt).toLocaleString()}</span>
                  <a
                    href={`mailto:${activeMessage.email}?subject=Re: ${encodeURIComponent(activeMessage.subject)}`}
                    className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white"
                  >
                    <Reply className="w-3.5 h-3.5" />
                    <span>Quick Reply to {activeMessage.email}</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-neutral-500 rounded-xl border border-neutral-800">
                Select an inquiry from the left to read full contents.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
