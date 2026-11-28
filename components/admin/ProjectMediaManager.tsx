'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import {
  Upload,
  Trash2,
  Star,
  MoveUp,
  MoveDown,
  Loader2,
  CheckCircle2,
  Plus,
  Link as LinkIcon,
  Cloud,
} from 'lucide-react';
import { ProjectMediaItem } from '@/lib/cms/types';
import { fetchWithAuth } from '@/lib/api-client';

interface ProjectMediaManagerProps {
  coverImage: string;
  coverPublicId?: string;
  gallery: ProjectMediaItem[];
  onChange: (data: {
    coverImage: string;
    coverPublicId?: string;
    gallery: ProjectMediaItem[];
  }) => void;
}

export function ProjectMediaManager({
  coverImage,
  coverPublicId,
  gallery,
  onChange,
}: ProjectMediaManagerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);
  const [manualUrlInput, setManualUrlInput] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [newAlt, setNewAlt] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setUploading(true);
    setUploadProgress(10);
    setStatusMessage(null);

    try {
      const formData = new FormData();
      Array.from(files).forEach((file) => {
        formData.append('files', file);
      });

      // Simulate progress progression for upload responsiveness
      const progressTimer = setInterval(() => {
        setUploadProgress((p) => (p < 90 ? p + 15 : p));
      }, 200);

      const res = await fetchWithAuth('/api/cms/upload?folder=projects', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressTimer);
      setUploadProgress(100);

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to upload images');
      }

      const result = await res.json();
      const newItems: ProjectMediaItem[] = (result.files || []).map((file: any, idx: number) => {
        const cleanName = (file.name || 'Project screenshot').replace(/\.[^/.]+$/, '');
        return {
          id: file.id || `media-${Date.now()}-${idx}`,
          url: file.url,
          publicId: file.publicId,
          alt: cleanName,
          caption: cleanName,
          type: 'screenshot',
          sortOrder: gallery.length + idx + 1,
        };
      });

      const updatedGallery = [...gallery, ...newItems];
      let newCover = coverImage;
      let newCoverPid = coverPublicId;

      // If no cover image was set yet, set the first uploaded image as cover
      if (!newCover && newItems.length > 0) {
        newCover = newItems[0].url;
        newCoverPid = newItems[0].publicId;
      }

      onChange({
        coverImage: newCover,
        coverPublicId: newCoverPid,
        gallery: updatedGallery,
      });

      setStatusMessage({
        type: 'success',
        text: `Successfully uploaded ${newItems.length} image${newItems.length > 1 ? 's' : ''}${
          result.cloudinaryActive ? ' to Cloudinary' : ' locally'
        }!`,
      });
    } catch (err: any) {
      console.error('Upload failed:', err);
      setStatusMessage({
        type: 'error',
        text: err.message || 'Image upload failed',
      });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setTimeout(() => setStatusMessage(null), 5000);
    }
  };

  const handleAddManualUrl = () => {
    if (!newUrl) return;

    const newItem: ProjectMediaItem = {
      id: `media-manual-${Date.now()}`,
      url: newUrl,
      alt: newAlt || 'Project image',
      caption: newAlt || '',
      type: 'screenshot',
      sortOrder: gallery.length + 1,
    };

    const updatedGallery = [...gallery, newItem];
    const newCover = coverImage || newUrl;

    onChange({
      coverImage: newCover,
      coverPublicId: coverPublicId,
      gallery: updatedGallery,
    });

    setNewUrl('');
    setNewAlt('');
    setManualUrlInput(false);
  };

  const setAsCover = (item: ProjectMediaItem) => {
    onChange({
      coverImage: item.url,
      coverPublicId: item.publicId,
      gallery,
    });
  };

  const removeItem = async (index: number) => {
    const item = gallery[index];
    if (!item) return;

    if (!window.confirm(`Delete "${item.alt || 'this image'}"? If stored in Cloudinary, the remote asset will also be destroyed.`)) {
      return;
    }

    // Call Cloudinary delete if publicId exists
    if (item.publicId) {
      try {
        await fetchWithAuth('/api/cms/upload', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ publicId: item.publicId, url: item.url }),
        });
      } catch (e) {
        console.warn('Could not delete remote asset:', e);
      }
    }

    const updatedGallery = gallery.filter((_, i) => i !== index);
    let newCover = coverImage;
    let newCoverPid = coverPublicId;

    if (coverImage === item.url) {
      newCover = updatedGallery.length > 0 ? updatedGallery[0].url : '';
      newCoverPid = updatedGallery.length > 0 ? updatedGallery[0].publicId : undefined;
    }

    onChange({
      coverImage: newCover,
      coverPublicId: newCoverPid,
      gallery: updatedGallery,
    });

    if (activeItemIndex === index) {
      setActiveItemIndex(null);
    }
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= gallery.length) return;

    const copy = [...gallery];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIndex, 0, moved);

    // Reassign sort orders
    const reordered = copy.map((item, idx) => ({ ...item, sortOrder: idx + 1 }));

    onChange({
      coverImage,
      coverPublicId,
      gallery: reordered,
    });
  };

  const updateItemField = (index: number, field: keyof ProjectMediaItem, value: any) => {
    const updated = [...gallery];
    updated[index] = { ...updated[index], [field]: value };
    onChange({
      coverImage,
      coverPublicId,
      gallery: updated,
    });
  };

  return (
    <div className="space-y-6">
      {/* Upload Header & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-neutral-800">
        <div>
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-neutral-200 flex items-center gap-2">
            <Cloud className="w-4 h-4 text-amber-400" />
            <span>Project Media & Cloudinary Gallery</span>
          </h3>
          <p className="text-xs text-neutral-400 mt-0.5">
            Upload cover image, desktop & mobile mockups, dashboard workflows, and architecture diagrams.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFilesSelected(e.target.files)}
          />

          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-100 hover:bg-white text-neutral-950 text-xs font-semibold tracking-tight transition-colors shadow-sm disabled:opacity-50"
          >
            {uploading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Uploading ({uploadProgress}%)...</span>
              </>
            ) : (
              <>
                <Upload className="w-3.5 h-3.5" />
                <span>+ Upload Images</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setManualUrlInput(!manualUrlInput)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 text-xs font-mono transition-colors"
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Add URL</span>
          </button>
        </div>
      </div>

      {/* Upload progress indicator */}
      {uploading && (
        <div className="p-4 rounded-xl border border-amber-900/50 bg-amber-950/20 space-y-2">
          <div className="flex justify-between text-xs font-mono text-amber-300">
            <span>Uploading assets to Cloudinary...</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Status banner */}
      {statusMessage && (
        <div
          className={`p-3 rounded-xl border text-xs font-mono flex items-center gap-2 ${
            statusMessage.type === 'success'
              ? 'bg-emerald-950/50 border-emerald-800 text-emerald-300'
              : 'bg-red-950/50 border-red-800 text-red-300'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Manual URL input drawer */}
      {manualUrlInput && (
        <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950 space-y-3">
          <div className="text-xs font-mono text-neutral-300 font-bold">Add Image via External URL</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="url"
              placeholder="https://images.unsplash.com/... or https://res.cloudinary.com/..."
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-white"
            />
            <input
              type="text"
              placeholder="Alt text / caption..."
              value={newAlt}
              onChange={(e) => setNewAlt(e.target.value)}
              className="px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-white"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setManualUrlInput(false)}
              className="px-3 py-1.5 rounded text-xs text-neutral-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAddManualUrl}
              disabled={!newUrl}
              className="px-3.5 py-1.5 rounded-lg bg-amber-400 text-neutral-950 text-xs font-semibold disabled:opacity-50"
            >
              Add to Gallery
            </button>
          </div>
        </div>
      )}

      {/* Current Cover Preview */}
      {coverImage && (
        <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/40 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 flex items-center gap-1.5 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>Current Project Cover Image</span>
            </span>
            {coverPublicId && (
              <span className="text-[10px] font-mono text-neutral-500 truncate max-w-xs">
                Cloudinary ID: {coverPublicId}
              </span>
            )}
          </div>
          <div className="relative aspect-[21/9] w-full max-h-56 rounded-lg overflow-hidden border border-neutral-800 bg-neutral-950">
            <Image
              src={coverImage}
              alt="Project Cover"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}

      {/* Media Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
          <span>Project Gallery ({gallery.length} assets)</span>
          <span className="text-[11px] text-neutral-500">
            Use arrows to reorder • Click &quot;Set as Cover&quot; to change primary showcase
          </span>
        </div>

        {gallery.length === 0 ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer border-2 border-dashed border-neutral-800 hover:border-neutral-700 rounded-xl p-8 text-center space-y-3 transition-colors bg-neutral-950/40"
          >
            <div className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center mx-auto text-neutral-400">
              <Plus className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono text-neutral-300">
              No images uploaded yet. Click to upload multiple screenshots and architecture diagrams.
            </div>
            <div className="text-[11px] text-neutral-500">
              Supports JPEG, PNG, WebP, SVG. Uploads directly to Cloudinary CDN.
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.map((item, index) => {
              const isCover = coverImage === item.url;
              return (
                <div
                  key={item.id || index}
                  className={`rounded-xl border overflow-hidden transition-all bg-neutral-950 flex flex-col ${
                    isCover
                      ? 'border-amber-400 ring-1 ring-amber-400/40'
                      : 'border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  {/* Image thumbnail container */}
                  <div className="relative aspect-[16/10] bg-neutral-900 w-full overflow-hidden group">
                    <Image
                      src={item.url}
                      alt={item.alt || 'Project media'}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />

                    {/* Cover badge */}
                    {isCover && (
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-amber-400 text-neutral-950 text-[10px] font-mono font-bold flex items-center gap-1 shadow">
                        <Star className="w-3 h-3 fill-neutral-950" />
                        <span>COVER</span>
                      </div>
                    )}

                    {/* Order position badge */}
                    <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur text-[10px] font-mono text-neutral-300">
                      #{index + 1}
                    </div>

                    {/* Hover controls overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                      {!isCover && (
                        <button
                          type="button"
                          onClick={() => setAsCover(item)}
                          className="px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-semibold font-mono flex items-center gap-1 shadow"
                        >
                          <Star className="w-3.5 h-3.5" />
                          <span>Set as Cover</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="p-1.5 rounded-lg bg-red-950 hover:bg-red-900 border border-red-800 text-red-300 shadow"
                        title="Delete asset"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Metadata & Controls */}
                  <div className="p-3 space-y-2.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-1">
                        <input
                          type="text"
                          value={item.caption || ''}
                          onChange={(e) => updateItemField(index, 'caption', e.target.value)}
                          placeholder="Caption (e.g. Dashboard overview)"
                          className="w-full px-2 py-1 rounded bg-neutral-900 border border-neutral-800 text-xs text-white focus:outline-none focus:border-neutral-600"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={item.alt || ''}
                          onChange={(e) => updateItemField(index, 'alt', e.target.value)}
                          placeholder="Alt text for SEO & a11y"
                          className="w-full px-2 py-1 rounded bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-400 focus:outline-none focus:border-neutral-600"
                        />

                        <select
                          value={item.type || 'screenshot'}
                          onChange={(e) => updateItemField(index, 'type', e.target.value)}
                          className="px-2 py-1 rounded bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-400 focus:outline-none"
                        >
                          <option value="screenshot">Screenshot</option>
                          <option value="architecture">Architecture</option>
                          <option value="mobile">Mobile</option>
                          <option value="image">General</option>
                        </select>
                      </div>
                    </div>

                    {/* Reordering Controls */}
                    <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-neutral-400 text-xs">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => moveItem(index, 'up')}
                          className="p-1 rounded hover:bg-neutral-800 disabled:opacity-30"
                          title="Move earlier"
                        >
                          <MoveUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={index === gallery.length - 1}
                          onClick={() => moveItem(index, 'down')}
                          className="p-1 rounded hover:bg-neutral-800 disabled:opacity-30"
                          title="Move later"
                        >
                          <MoveDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.publicId && (
                          <span className="text-[10px] font-mono text-neutral-500 truncate max-w-[120px]" title={item.publicId}>
                            {item.publicId}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
