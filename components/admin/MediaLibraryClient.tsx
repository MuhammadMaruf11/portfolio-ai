'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check, Copy, ExternalLink, Image as ImageIcon, Loader2, Trash2, Upload } from 'lucide-react';
import { fetchWithAuth } from '@/lib/api-client';

export function MediaLibraryClient() {
  const [uploading, setUploading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  // Pre-seeded high quality project media + local uploads
  const [images, setImages] = useState<Array<{ id: string; url: string; name: string }>>([
    {
      id: 'img-1',
      url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop',
      name: 'smart-education-management.jpg',
    },
    {
      id: 'img-2',
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
      name: 'accounting-system-ledger.jpg',
    },
    {
      id: 'img-3',
      url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop',
      name: 'wenexus-booking-portal.jpg',
    },
    {
      id: 'img-4',
      url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
      name: 'payrun-hrm-payroll.jpg',
    },
    {
      id: 'img-5',
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
      name: 'fullstack-code-terminal.jpg',
    },
    {
      id: 'img-6',
      url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop',
      name: 'frontliner-ai-platform.jpg',
    },
  ]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const file = files[0];
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetchWithAuth('/api/cms/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Upload failed');
      }
      const data = await res.json();
      const imageUrl = data.url || data.files?.[0]?.url;

      setImages((prev) => [
        {
          id: `upload-${Date.now()}`,
          url: imageUrl,
          name: data.filename || data.files?.[0]?.name || file.name,
        },
        ...prev,
      ]);
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Error uploading image. Please check credentials or file.');
    } finally {
      setUploading(false);
      // Reset input
      e.target.value = '';
    }
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const handleRemove = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="pb-4 border-b border-neutral-800">
        <h1 className="text-xl font-bold tracking-tight text-white uppercase font-mono">
          Media Library & Asset Storage
        </h1>
        <p className="text-xs text-neutral-400">
          Upload project screenshots, cover images, and assets directly to local storage or CDN.
        </p>
      </div>

      {/* Upload Zone */}
      <div className="p-8 rounded-2xl border-2 border-dashed border-neutral-800 hover:border-neutral-700 bg-neutral-900/40 text-center space-y-4 transition-colors">
        <div className="w-12 h-12 rounded-xl bg-neutral-800 flex items-center justify-center mx-auto text-neutral-300">
          {uploading ? (
            <Loader2 className="w-6 h-6 animate-spin text-neutral-200" />
          ) : (
            <Upload className="w-6 h-6" />
          )}
        </div>

        <div className="space-y-1">
          <p className="text-sm font-semibold text-white">
            {uploading ? 'Processing & saving image...' : 'Upload project media or screenshots'}
          </p>
          <p className="text-xs text-neutral-500 font-mono">
            PNG, JPG, WebP, SVG up to 5MB supported
          </p>
        </div>

        <div>
          <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-100 hover:bg-white text-neutral-950 text-xs font-semibold tracking-tight transition-colors">
            <span>Select Local Image</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
              disabled={uploading}
            />
          </label>
        </div>
      </div>

      {/* Grid of Images */}
      <div className="space-y-3">
        <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
          Available Assets ({images.length})
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              className="rounded-xl border border-neutral-800 bg-neutral-900/60 overflow-hidden space-y-2 group flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full bg-neutral-950">
                <Image
                  src={img.url}
                  alt={img.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-3 space-y-2">
                <div className="text-xs font-mono text-neutral-300 truncate" title={img.name}>
                  {img.name}
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-neutral-800/80">
                  <button
                    onClick={() => copyToClipboard(img.url)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-neutral-400 hover:text-white transition-colors"
                  >
                    {copiedUrl === img.url ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={img.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-neutral-500 hover:text-neutral-300 p-1"
                      title="Open full size"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => handleRemove(img.id)}
                      className="text-neutral-500 hover:text-red-400 p-1"
                      title="Delete asset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
