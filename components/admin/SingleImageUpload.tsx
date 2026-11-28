'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Upload, Trash2, Loader2, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { fetchWithAuth } from '@/lib/api-client';

interface SingleImageUploadProps {
  label: string;
  description?: string;
  imageUrl?: string;
  publicId?: string;
  altText?: string;
  folder?: string;
  aspectRatio?: 'square' | 'wide' | 'portrait' | 'auto';
  onImageChange: (data: { url: string; publicId?: string; altText?: string }) => void;
  onRemove?: () => void;
}

export function SingleImageUpload({
  label,
  description,
  imageUrl,
  publicId,
  altText,
  folder = 'branding',
  aspectRatio = 'auto',
  onImageChange,
  onRemove,
}: SingleImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleUpload = async (file: File) => {
    setUploading(true);
    setError('');
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetchWithAuth(`/api/cms/upload?folder=${folder}`, {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to upload image');
      }

      const data = await res.json();
      const uploadedFile = data.files?.[0] || { url: data.url, publicId: data.publicId };
      if (!uploadedFile || !uploadedFile.url) throw new Error('No image URL returned from server');

      onImageChange({
        url: uploadedFile.url,
        publicId: uploadedFile.publicId,
        altText: altText || file.name.replace(/\.[^/.]+$/, ''),
      });

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      console.error('Single upload failed:', err);
      setError(err.message || 'Upload failed');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemove = async () => {
    if (publicId) {
      try {
        await fetch('/api/cms/upload', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ publicId, url: imageUrl }),
        });
      } catch (err) {
        console.warn('Failed to delete asset remotely:', err);
      }
    }

    if (onRemove) {
      onRemove();
    } else {
      onImageChange({ url: '', publicId: undefined, altText: '' });
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-mono text-neutral-300 font-bold">{label}</label>
        {publicId && (
          <span className="text-[10px] font-mono text-neutral-500 truncate max-w-[150px]">
            {publicId}
          </span>
        )}
      </div>

      {description && <p className="text-[11px] text-neutral-400">{description}</p>}

      {error && (
        <div className="p-2 rounded bg-red-950/60 border border-red-900 text-red-300 text-xs font-mono">
          {error}
        </div>
      )}

      {imageUrl ? (
        <div className="p-3 rounded-xl border border-neutral-800 bg-neutral-950 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`relative bg-neutral-900 rounded-lg overflow-hidden border border-neutral-800 shrink-0 ${
                aspectRatio === 'square'
                  ? 'w-14 h-14'
                  : aspectRatio === 'wide'
                  ? 'w-24 h-12'
                  : aspectRatio === 'portrait'
                  ? 'w-12 h-16'
                  : 'w-16 h-12'
              }`}
            >
              <Image
                src={imageUrl}
                alt={altText || label}
                fill
                className="object-contain p-1"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="min-w-0 space-y-0.5">
              <div className="text-xs font-mono text-white truncate max-w-xs">{imageUrl}</div>
              {altText && <div className="text-[11px] text-neutral-400 truncate">Alt: {altText}</div>}
              {success && (
                <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Uploaded to Cloudinary</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUpload(file);
              }}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="px-2.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-mono disabled:opacity-50"
            >
              {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Replace'}
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="p-1.5 rounded-lg bg-red-950 hover:bg-red-900 border border-red-800 text-red-300"
              title="Remove asset"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="cursor-pointer border border-dashed border-neutral-800 hover:border-neutral-700 rounded-xl p-4 text-center space-y-1.5 transition-colors bg-neutral-950/40"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleUpload(file);
            }}
          />
          <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center mx-auto text-neutral-400">
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
          </div>
          <div className="text-xs font-mono text-neutral-300">
            {uploading ? 'Uploading to Cloudinary...' : `Upload ${label}`}
          </div>
          <div className="text-[10px] font-mono text-neutral-500">
            Click to browse file (PNG, SVG, JPG, WebP)
          </div>
        </div>
      )}
    </div>
  );
}
