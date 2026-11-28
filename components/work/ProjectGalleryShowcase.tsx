'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Maximize2, X, ChevronLeft, ChevronRight, Layers, Smartphone, Layout, Cpu } from 'lucide-react';
import { ProjectMediaItem } from '@/lib/cms/types';

interface ProjectGalleryShowcaseProps {
  gallery: ProjectMediaItem[];
  projectName: string;
}

export function ProjectGalleryShowcase({ gallery, projectName }: ProjectGalleryShowcaseProps) {
  const [activeType, setActiveType] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!gallery || gallery.length === 0) {
    return null;
  }

  const filteredItems = activeType === 'all'
    ? gallery
    : gallery.filter((item) => item.type === activeType);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
  };

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <div className="space-y-6">
      {/* Type Filter Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface-subtle border border-border text-xs font-mono shadow-2xs">
          {[
            { key: 'all', label: 'All Media', icon: Layers },
            { key: 'screenshot', label: 'Screenshots', icon: Layout },
            { key: 'architecture', label: 'Architecture', icon: Cpu },
            { key: 'mobile', label: 'Mobile', icon: Smartphone },
          ].map((tab) => {
            const Icon = tab.icon;
            const count = tab.key === 'all'
              ? gallery.length
              : gallery.filter((i) => i.type === tab.key).length;

            if (tab.key !== 'all' && count === 0) return null;

            return (
              <button
                key={tab.key}
                onClick={() => setActiveType(tab.key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-semibold ${
                  activeType === tab.key
                    ? 'bg-surface text-foreground shadow-2xs font-bold border border-border'
                    : 'text-foreground-muted hover:text-foreground'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-accent" />
                <span>{tab.label}</span>
                <span className="text-[10px] text-foreground-subtle">({count})</span>
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono text-foreground-muted">
          Showing {filteredItems.length} of {gallery.length} verified screenshots
        </span>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.map((item, index) => (
          <div
            key={item.id || index}
            onClick={() => openLightbox(index)}
            className="group relative cursor-pointer rounded-2xl overflow-hidden border border-border bg-surface hover:border-accent transition-all duration-300 shadow-xs hover:shadow-md"
          >
            {/* Image Box */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
              <Image
                src={item.url}
                alt={item.alt || `${projectName} screenshot ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors" />

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg bg-surface/90 backdrop-blur-sm border border-border text-foreground shadow-xs">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-0.5 rounded-full bg-surface/90 backdrop-blur-sm border border-border text-[10px] font-mono text-foreground uppercase font-bold shadow-2xs">
                  {item.type || 'Screenshot'}
                </span>
              </div>
            </div>

            {/* Caption Banner */}
            <div className="p-4 border-t border-border bg-surface">
              <div className="text-xs font-semibold text-foreground group-hover:text-accent transition-colors">
                {item.caption || item.alt || `Product interface view #${index + 1}`}
              </div>
              {item.alt && item.alt !== item.caption && (
                <div className="text-[11px] font-mono text-foreground-muted mt-0.5 truncate">
                  {item.alt}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-200">
          {/* Header */}
          <div className="flex items-center justify-between text-white z-10">
            <div>
              <div className="text-xs font-mono text-neutral-400">
                {projectName} • Image {lightboxIndex + 1} of {filteredItems.length}
              </div>
              <div className="text-sm font-semibold text-neutral-200">
                {filteredItems[lightboxIndex].caption || filteredItems[lightboxIndex].alt}
              </div>
            </div>
            <button
              onClick={closeLightbox}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Display */}
          <div className="relative flex-1 w-full max-w-6xl mx-auto my-4 flex items-center justify-center">
            <div className="relative w-full h-full max-h-[80vh] flex items-center justify-center">
              <Image
                src={filteredItems[lightboxIndex].url}
                alt={filteredItems[lightboxIndex].alt || 'Expanded screenshot'}
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Controls */}
            {filteredItems.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-2 sm:left-4 p-3 rounded-full bg-neutral-900/80 border border-neutral-700 text-white hover:bg-neutral-800 transition-colors shadow-lg cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-2 sm:right-4 p-3 rounded-full bg-neutral-900/80 border border-neutral-700 text-white hover:bg-neutral-800 transition-colors shadow-lg cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Footer with Alt text */}
          <div className="text-center text-xs font-mono text-neutral-400">
            {filteredItems[lightboxIndex].alt && (
              <span>Alt: {filteredItems[lightboxIndex].alt}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
