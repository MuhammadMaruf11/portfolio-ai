'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Loader2, Save, User, Sparkles } from 'lucide-react';
import { Profile } from '@/lib/cms/types';
import { SingleImageUpload } from '@/components/admin/SingleImageUpload';
import { RichTextEditor } from '@/components/ui/RichTextEditor';

interface ProfileEditorClientProps {
  initialProfile: Profile;
}

export function ProfileEditorClient({ initialProfile }: ProfileEditorClientProps) {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleStatChange = (index: number, field: string, value: string) => {
    const newStats = [...profile.stats];
    newStats[index] = { ...newStats[index], [field]: value };
    setProfile({ ...profile, stats: newStats });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setError('');

    try {
      const res = await fetch('/api/cms/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });

      if (!res.ok) throw new Error('Failed to update profile');

      setSuccess(true);
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Error updating profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase font-mono">
            Profile & Developer Identity
          </h1>
          <p className="text-xs text-neutral-400">
            Control personal avatar image, bio, availability status, communication channels, and featured stats.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {success && (
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Saved</span>
            </span>
          )}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-neutral-100 hover:bg-white text-neutral-950 text-xs font-semibold tracking-tight transition-colors shadow-sm disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>Save Profile</span>
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-950/60 border border-red-900 text-red-300 text-xs font-mono">
          {error}
        </div>
      )}

      {/* Cloudinary Profile Avatar Management */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-2">
            <User className="w-4 h-4 text-amber-400" />
            <span>Profile Photo & Avatar (Cloudinary Media)</span>
          </h2>
          <span className="text-[11px] font-mono text-neutral-500">
            Rendered in Hero, Navigation, and About sections
          </span>
        </div>

        <SingleImageUpload
          label="Profile Headshot / Avatar"
          description="Upload high-resolution headshot or developer avatar. Stored and optimized via Cloudinary CDN."
          imageUrl={profile.avatarUrl}
          publicId={profile.avatarPublicId}
          altText={profile.avatarAlt || `${profile.name} - Frontend Full Stack Engineer`}
          folder="profile"
          aspectRatio="square"
          onImageChange={({ url, publicId, altText }) =>
            setProfile({
              ...profile,
              avatarUrl: url,
              avatarPublicId: publicId,
              avatarAlt: altText,
            })
          }
          onRemove={() =>
            setProfile({
              ...profile,
              avatarUrl: '',
              avatarPublicId: undefined,
              avatarAlt: '',
            })
          }
        />

        <div className="space-y-1.5 pt-2">
          <label className="text-xs font-mono text-neutral-300">Avatar Alt Text (Accessibility & SEO)</label>
          <input
            type="text"
            value={profile.avatarAlt || ''}
            onChange={(e) => setProfile({ ...profile, avatarAlt: e.target.value })}
            placeholder="e.g. Muhammad Maruf - Senior Frontend Engineer"
            className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
          />
        </div>
      </div>

      {/* About Page Featured Photo */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-2">
            <User className="w-4 h-4 text-sky-400" />
            <span>About Page Featured Photo (CMS Photo)</span>
          </h2>
          <span className="text-[11px] font-mono text-neutral-500">
            Rendered on the public /about page
          </span>
        </div>

        <SingleImageUpload
          label="About Page Hero Portrait"
          description="High-resolution portrait photo displayed prominently on the /about page. Upload via Cloudinary or paste a direct image URL below."
          imageUrl={profile.aboutImageUrl || ''}
          publicId={profile.aboutImagePublicId}
          altText={profile.aboutImageAlt || `${profile.name} - About Featured Photo`}
          folder="about"
          aspectRatio="portrait"
          onImageChange={({ url, publicId, altText }) =>
            setProfile({
              ...profile,
              aboutImageUrl: url,
              aboutImagePublicId: publicId,
              aboutImageAlt: altText,
            })
          }
          onRemove={() =>
            setProfile({
              ...profile,
              aboutImageUrl: '',
              aboutImagePublicId: undefined,
              aboutImageAlt: '',
            })
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Or Direct Image URL</label>
            <input
              type="url"
              value={profile.aboutImageUrl || ''}
              onChange={(e) => setProfile({ ...profile, aboutImageUrl: e.target.value })}
              placeholder="https://example.com/my-photo.jpg"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Photo Alt Text (SEO & A11y)</label>
            <input
              type="text"
              value={profile.aboutImageAlt || ''}
              onChange={(e) => setProfile({ ...profile, aboutImageAlt: e.target.value })}
              placeholder="e.g. Muhammad Maruf portrait"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>
        </div>
      </div>

      {/* Identity Details */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-5">
        <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300">
          Core Identity
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Full Name</label>
            <input
              type="text"
              required
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Professional Title</label>
            <input
              type="text"
              required
              value={profile.title}
              onChange={(e) => setProfile({ ...profile, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Availability Status</label>
            <select
              value={profile.availabilityStatus}
              onChange={(e) => setProfile({ ...profile, availabilityStatus: e.target.value as any })}
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            >
              <option value="Available for Hire">Available for Hire</option>
              <option value="Open to Select Opportunities">Open to Select Opportunities</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Physical Location</label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-neutral-300">Short Bio (Hero & Meta)</label>
          <textarea
            rows={3}
            value={profile.shortBio}
            onChange={(e) => setProfile({ ...profile, shortBio: e.target.value })}
            className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600 resize-none leading-relaxed"
          />
        </div>

        <div className="space-y-1.5">
          <RichTextEditor
            label="Full Bio / Overview (Rich Text)"
            value={profile.bio}
            onChange={(html) => setProfile({ ...profile, bio: html })}
            placeholder="Comprehensive overview of engineering experience..."
            minHeight="120px"
          />
        </div>

        <div className="space-y-1.5">
          <RichTextEditor
            label="About Page Narrative (Rich Text)"
            value={profile.aboutMarkdown || ''}
            onChange={(html) => setProfile({ ...profile, aboutMarkdown: html })}
            placeholder="In-depth narrative of professional journey, core philosophy, and engineering standards..."
            minHeight="160px"
          />
        </div>
      </div>

      {/* Communication & Channels */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-5">
        <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300">
          Contact Channels & Links
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Email Address</label>
            <input
              type="email"
              required
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">WhatsApp / Direct Line</label>
            <input
              type="text"
              required
              value={profile.whatsapp}
              onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs focus:outline-none focus:border-neutral-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">GitHub URL</label>
            <input
              type="url"
              value={profile.github}
              onChange={(e) => setProfile({ ...profile, github: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">LinkedIn URL</label>
            <input
              type="url"
              value={profile.linkedin}
              onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Resume / CV URL</label>
            <input
              type="text"
              value={profile.resumeUrl || ''}
              onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })}
              placeholder="https://... or /resume.pdf"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-300">Portfolio Canonical URL</label>
            <input
              type="url"
              value={profile.portfolioUrl || ''}
              onChange={(e) => setProfile({ ...profile, portfolioUrl: e.target.value })}
              placeholder="https://muhammad-maruf.vercel.app/"
              className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 text-xs font-mono focus:outline-none focus:border-neutral-600"
            />
          </div>
        </div>
      </div>

      {/* Featured Statistics */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-5">
        <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300">
          Featured Quantitative Metrics
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {profile.stats.map((stat, idx) => (
            <div key={idx} className="p-4 rounded-lg bg-neutral-950 border border-neutral-800 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-mono text-neutral-500">Value</label>
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) => handleStatChange(idx, 'value', e.target.value)}
                    className="w-full px-2 py-1 rounded bg-neutral-900 border border-neutral-700 text-xs font-mono text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-neutral-500">Label</label>
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                    className="w-full px-2 py-1 rounded bg-neutral-900 border border-neutral-700 text-xs text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-mono text-neutral-500">Context</label>
                <input
                  type="text"
                  value={stat.description || ''}
                  onChange={(e) => handleStatChange(idx, 'description', e.target.value)}
                  className="w-full px-2 py-1 rounded bg-neutral-900 border border-neutral-700 text-[11px] text-neutral-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
