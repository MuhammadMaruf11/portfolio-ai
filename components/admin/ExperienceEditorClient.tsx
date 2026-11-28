'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { Experience } from '@/lib/cms/types';

interface ExperienceEditorClientProps {
  initialExperience: Experience[];
}

export function ExperienceEditorClient({ initialExperience }: ExperienceEditorClientProps) {
  const router = useRouter();
  const [experienceList, setExperienceList] = useState<Experience[]>(initialExperience);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleAdd = () => {
    const newEntry: Experience = {
      id: `exp-${Date.now()}`,
      role: 'Frontend Developer',
      company: 'Company Name',
      companyUrl: '',
      location: 'Dhaka, Bangladesh',
      startDate: '2024',
      endDate: 'Present',
      isCurrent: true,
      employmentType: 'Full-time',
      description: 'Built high-performance web applications...',
      responsibilities: ['Engineered scalable components', 'Integrated REST APIs'],
      technologies: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      sortOrder: experienceList.length + 1,
    };
    setExperienceList([newEntry, ...experienceList]);
  };

  const handleChange = (index: number, field: keyof Experience, value: any) => {
    const updated = [...experienceList];
    updated[index] = { ...updated[index], [field]: value };
    setExperienceList(updated);
  };

  const handleRemove = (index: number) => {
    if (!window.confirm('Delete this career milestone?')) return;
    setExperienceList(experienceList.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccess(false);
    setError('');

    try {
      const res = await fetch('/api/cms/experience', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(experienceList),
      });

      if (!res.ok) throw new Error('Failed to save experience list');

      setSuccess(true);
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Error saving experience');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase font-mono">
            Work Experience Management
          </h1>
          <p className="text-xs text-neutral-400">
            Edit career chronology, verifiable responsibilities, tenure dates, and production tech tags.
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
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-200 text-xs font-mono transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Position</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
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
                <span>Save All Changes</span>
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-950/60 border border-red-900 text-red-300 text-xs">
          {error}
        </div>
      )}

      <div className="space-y-6">
        {experienceList.map((exp, idx) => (
          <div
            key={exp.id}
            className="p-6 rounded-xl border border-neutral-800 bg-neutral-900/60 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800/80">
              <span className="text-xs font-mono text-neutral-400">
                Milestone #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="text-neutral-500 hover:text-red-400 p-1 rounded"
                title="Remove Entry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">Role</label>
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) => handleChange(idx, 'role', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">Company</label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => handleChange(idx, 'company', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">Company URL</label>
                <input
                  type="text"
                  value={exp.companyUrl || ''}
                  onChange={(e) => handleChange(idx, 'companyUrl', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">Start Date</label>
                <input
                  type="text"
                  value={exp.startDate}
                  onChange={(e) => handleChange(idx, 'startDate', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">End Date</label>
                <input
                  type="text"
                  value={exp.endDate}
                  onChange={(e) => handleChange(idx, 'endDate', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">Employment Type</label>
                <input
                  type="text"
                  value={exp.employmentType}
                  onChange={(e) => handleChange(idx, 'employmentType', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-neutral-400">Description</label>
              <textarea
                rows={2}
                value={exp.description}
                onChange={(e) => handleChange(idx, 'description', e.target.value)}
                className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white resize-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-neutral-400">
                Key Responsibilities (one per line)
              </label>
              <textarea
                rows={3}
                value={exp.responsibilities.join('\n')}
                onChange={(e) =>
                  handleChange(
                    idx,
                    'responsibilities',
                    e.target.value.split('\n').filter(Boolean)
                  )
                }
                className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white font-mono leading-relaxed"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-neutral-400">
                Technologies Used (comma-separated)
              </label>
              <input
                type="text"
                value={exp.technologies.join(', ')}
                onChange={(e) =>
                  handleChange(
                    idx,
                    'technologies',
                    e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                  )
                }
                className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white font-mono"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
