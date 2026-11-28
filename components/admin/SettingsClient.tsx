'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Palette,
  RotateCcw,
  Save,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { SiteSettings } from '@/lib/cms/types';
import { SingleImageUpload } from '@/components/admin/SingleImageUpload';

interface SettingsClientProps {
  initialSettings: SiteSettings;
}

const THEME_PRESETS = [
  {
    name: 'Logo Electric Azure & Obsidian (Current Logo)',
    primaryColor: '#0284C7',
    secondaryColor: '#0F172A',
    accentColor: '#38BDF8',
    backgroundColor: '#0A0E1A',
    textColor: '#F8FAFC',
    mutedColor: '#94A3B8',
    borderColor: '#1E293B',
  },
  {
    name: 'Emerald Teal & Forest Obsidian',
    primaryColor: '#0D9488',
    secondaryColor: '#042F2E',
    accentColor: '#2DD4BF',
    backgroundColor: '#051C1B',
    textColor: '#F0FDFA',
    mutedColor: '#5EEAD4',
    borderColor: '#115E59',
  },
  {
    name: 'Warm Terracotta Ochre & Espresso',
    primaryColor: '#C45F2C',
    secondaryColor: '#281B16',
    accentColor: '#E28054',
    backgroundColor: '#181A20',
    textColor: '#EFF2F6',
    mutedColor: '#9BA3B3',
    borderColor: '#3A2820',
  },
  {
    name: 'Royal Cobalt & Midnight Blue',
    primaryColor: '#2563EB',
    secondaryColor: '#0B1120',
    accentColor: '#60A5FA',
    backgroundColor: '#0B1120',
    textColor: '#F8FAFC',
    mutedColor: '#93C5FD',
    borderColor: '#1E293B',
  },
];

export function SettingsClient({ initialSettings }: SettingsClientProps) {
  const router = useRouter();
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [error, setError] = useState('');

  const applyPreset = (preset: typeof THEME_PRESETS[0]) => {
    setSettings((prev) => ({
      ...prev,
      backgroundColor: preset.backgroundColor,
      textColor: preset.textColor,
      primaryColor: preset.primaryColor,
      secondaryColor: preset.secondaryColor,
      mutedColor: preset.mutedColor,
      borderColor: preset.borderColor,
      accentColor: preset.accentColor,
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setError('');

    try {
      const res = await fetch('/api/cms/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (!res.ok) throw new Error('Failed to update settings');

      setSuccess(true);
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Error updating settings');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to reset all data back to the original Muhammad Maruf portfolio data? Any custom projects or modifications will be reverted.'
    );
    if (!confirmed) return;

    setResetting(true);
    setResetSuccess(false);
    setError('');

    try {
      const res = await fetch('/api/cms/reset', { method: 'POST' });
      if (!res.ok) throw new Error('Failed to reset dataset');

      setResetSuccess(true);
      setTimeout(() => {
        router.push('/admin');
        router.refresh();
      }, 1000);
    } catch (err: any) {
      setError(err.message || 'Failed to reset dataset');
      setResetting(false);
    }
  };

  return (
    <div className="space-y-10 max-w-4xl pb-16">
      <div className="pb-4 border-b border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase font-mono">
            System & Portfolio Settings
          </h1>
          <p className="text-xs text-neutral-400">
            Branding logos, dynamic CSS color tokens, search engine optimization, and system state.
          </p>
        </div>

        {success && (
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings Saved</span>
          </span>
        )}
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-950/60 border border-red-900 text-red-300 text-xs font-mono">
          {error}
        </div>
      )}

      {/* Global Config Form */}
      <form onSubmit={handleSave} className="space-y-8">
        {/* BRANDING & LOGOS */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
          <div className="border-b border-neutral-800 pb-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300">
              Logo & Visual Identity Assets (Cloudinary)
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              Upload site branding. If no logo image is uploaded, the site gracefully renders the brand text.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Brand / Logo Text Fallback *</label>
            <input
              type="text"
              required
              value={settings.logoText || ''}
              onChange={(e) => setSettings({ ...settings, logoText: e.target.value })}
              placeholder="e.g. MUHAMMAD MARUF // DEV"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <SingleImageUpload
              label="Primary Site Logo"
              description="Vector SVG or PNG logo for site header navigation"
              imageUrl={settings.logoUrl}
              publicId={settings.logoPublicId}
              folder="branding"
              aspectRatio="wide"
              onImageChange={({ url, publicId }) =>
                setSettings({ ...settings, logoUrl: url, logoPublicId: publicId })
              }
              onRemove={() =>
                setSettings({ ...settings, logoUrl: '', logoPublicId: undefined })
              }
            />

            <SingleImageUpload
              label="Favicon / App Icon"
              description="Square 32x32 / 64x64 icon for browser tab"
              imageUrl={settings.faviconUrl}
              publicId={settings.faviconPublicId}
              folder="branding"
              aspectRatio="square"
              onImageChange={({ url, publicId }) =>
                setSettings({ ...settings, faviconUrl: url, faviconPublicId: publicId })
              }
              onRemove={() =>
                setSettings({ ...settings, faviconUrl: '', faviconPublicId: undefined })
              }
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <SingleImageUpload
              label="Optional Light Theme Logo"
              description="Used when rendering on light surfaces or exports"
              imageUrl={settings.lightLogoUrl}
              publicId={settings.lightLogoPublicId}
              folder="branding"
              aspectRatio="wide"
              onImageChange={({ url, publicId }) =>
                setSettings({ ...settings, lightLogoUrl: url, lightLogoPublicId: publicId })
              }
              onRemove={() =>
                setSettings({ ...settings, lightLogoUrl: '', lightLogoPublicId: undefined })
              }
            />

            <SingleImageUpload
              label="Optional Dark Theme Logo"
              description="Alternative monochrome logo for dark surfaces"
              imageUrl={settings.darkLogoUrl}
              publicId={settings.darkLogoPublicId}
              folder="branding"
              aspectRatio="wide"
              onImageChange={({ url, publicId }) =>
                setSettings({ ...settings, darkLogoUrl: url, darkLogoPublicId: publicId })
              }
              onRemove={() =>
                setSettings({ ...settings, darkLogoUrl: '', darkLogoPublicId: undefined })
              }
            />
          </div>
        </div>

        {/* DYNAMIC THEME COLOR TOKENS */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-2">
                <Palette className="w-4 h-4 text-amber-400" />
                <span>Theme Color System (CSS Variables)</span>
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                Customize palette variables across the entire public website. Strictly no gradients.
              </p>
            </div>
          </div>

          {/* Presets */}
          <div className="space-y-2">
            <div className="text-xs font-mono text-neutral-400">Quick Palette Presets:</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {THEME_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="p-2.5 rounded-lg border border-neutral-800 hover:border-neutral-600 bg-neutral-950 text-left space-y-2 transition-colors group"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-3 h-3 rounded-full border border-neutral-700"
                      style={{ backgroundColor: preset.backgroundColor }}
                    />
                    <span
                      className="w-3 h-3 rounded-full border border-neutral-700"
                      style={{ backgroundColor: preset.primaryColor }}
                    />
                    <span
                      className="w-3 h-3 rounded-full border border-neutral-700"
                      style={{ backgroundColor: preset.borderColor }}
                    />
                  </div>
                  <div className="text-[11px] font-mono text-neutral-300 group-hover:text-white leading-tight">
                    {preset.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Color inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Background Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={settings.backgroundColor || '#0a0a0a'}
                  onChange={(e) => setSettings({ ...settings, backgroundColor: e.target.value })}
                  className="w-8 h-8 rounded border border-neutral-700 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.backgroundColor || '#0a0a0a'}
                  onChange={(e) => setSettings({ ...settings, backgroundColor: e.target.value })}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-mono text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Text / Foreground Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={settings.textColor || '#ededed'}
                  onChange={(e) => setSettings({ ...settings, textColor: e.target.value })}
                  className="w-8 h-8 rounded border border-neutral-700 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.textColor || '#ededed'}
                  onChange={(e) => setSettings({ ...settings, textColor: e.target.value })}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-mono text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Primary Accent Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={settings.primaryColor || '#f59e0b'}
                  onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                  className="w-8 h-8 rounded border border-neutral-700 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.primaryColor || '#f59e0b'}
                  onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-mono text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Secondary / Container Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={settings.secondaryColor || '#171717'}
                  onChange={(e) => setSettings({ ...settings, secondaryColor: e.target.value })}
                  className="w-8 h-8 rounded border border-neutral-700 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.secondaryColor || '#171717'}
                  onChange={(e) => setSettings({ ...settings, secondaryColor: e.target.value })}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-mono text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Border Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={settings.borderColor || '#262626'}
                  onChange={(e) => setSettings({ ...settings, borderColor: e.target.value })}
                  className="w-8 h-8 rounded border border-neutral-700 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.borderColor || '#262626'}
                  onChange={(e) => setSettings({ ...settings, borderColor: e.target.value })}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-mono text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Muted Text Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={settings.mutedColor || '#737373'}
                  onChange={(e) => setSettings({ ...settings, mutedColor: e.target.value })}
                  className="w-8 h-8 rounded border border-neutral-700 bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.mutedColor || '#737373'}
                  onChange={(e) => setSettings({ ...settings, mutedColor: e.target.value })}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-mono text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SEO & IDENTITY */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-5">
          <div className="border-b border-neutral-800 pb-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300">
              Site Title & Search Engine Metadata
            </h2>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Site Title</label>
            <input
              type="text"
              required
              value={settings.siteTitle}
              onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Meta Description</label>
            <textarea
              rows={3}
              required
              value={settings.siteDescription}
              onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600 resize-none leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Google Analytics ID</label>
              <input
                type="text"
                value={settings.analyticsGoogleId || ''}
                onChange={(e) => setSettings({ ...settings, analyticsGoogleId: e.target.value })}
                placeholder="G-XXXXXXXXXX"
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300">Reduced Motion Support</label>
              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-neutral-300">
                  <input
                    type="checkbox"
                    checked={settings.enableReducedMotionOption || false}
                    onChange={(e) =>
                      setSettings({ ...settings, enableReducedMotionOption: e.target.checked })
                    }
                    className="rounded border-neutral-800 text-amber-400 focus:ring-0 bg-neutral-950"
                  />
                  <span>Respect user prefers-reduced-motion OS preferences</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-neutral-100 hover:bg-white text-neutral-950 text-xs font-semibold tracking-tight transition-colors shadow-sm disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Saving Changes...</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>Save All Settings</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Danger Zone: Restore / Reset Data */}
      <div className="rounded-xl border border-red-950/80 bg-red-950/20 p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-400 uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4" />
          <span>Danger Zone: Master Data Recovery</span>
        </div>

        <p className="text-xs text-neutral-400 leading-relaxed">
          Reset all CMS entities (projects, experience, bio, education, technologies) back to the pristine verified dataset for Muhammad Maruf.
        </p>

        {resetSuccess && (
          <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs font-mono">
            Dataset restored successfully! Refreshing dashboard...
          </div>
        )}

        <button
          type="button"
          onClick={handleReset}
          disabled={resetting}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-950 hover:bg-red-900 border border-red-800 text-red-200 text-xs font-mono transition-colors disabled:opacity-50"
        >
          {resetting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Restoring Dataset...</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Muhammad Maruf Initial Dataset</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
