'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { Education } from '@/lib/cms/types';

interface EducationEditorClientProps {
  initialEducation: Education[];
}

export function EducationEditorClient({ initialEducation }: EducationEditorClientProps) {
  const router = useRouter();
  const [educationList, setEducationList] = useState<Education[]>(initialEducation);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleAdd = () => {
    const newEntry: Education = {
      id: `edu-${Date.now()}`,
      degree: 'Certificate / Degree',
      subject: 'Computer Science & Engineering',
      institution: 'Institution Name',
      location: 'Dhaka, Bangladesh',
      startYear: '2020',
      endYear: '2024',
      description: '',
      sortOrder: educationList.length + 1,
    };
    setEducationList([newEntry, ...educationList]);
  };

  const handleChange = (index: number, field: keyof Education, value: any) => {
    const updated = [...educationList];
    updated[index] = { ...updated[index], [field]: value };
    setEducationList(updated);
  };

  const handleRemove = (index: number) => {
    if (!window.confirm('Delete this education entry?')) return;
    setEducationList(educationList.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccess(false);
    setError('');

    try {
      const res = await fetch('/api/cms/education', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(educationList),
      });

      if (!res.ok) throw new Error('Failed to save education');

      setSuccess(true);
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Error saving education');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase font-mono">
            Education & Academic Credentials
          </h1>
          <p className="text-xs text-neutral-400">
            Manage university degrees, engineering programs, and certifications.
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
            <span>Add Degree</span>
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
        {educationList.map((edu, idx) => (
          <div
            key={edu.id}
            className="p-6 rounded-xl border border-neutral-800 bg-neutral-900/60 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800/80">
              <span className="text-xs font-mono text-neutral-400">
                Academic Entry #{idx + 1}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">Degree</label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => handleChange(idx, 'degree', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">Field / Subject</label>
                <input
                  type="text"
                  value={edu.subject}
                  onChange={(e) => handleChange(idx, 'subject', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">Institution</label>
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => handleChange(idx, 'institution', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">Start Year</label>
                <input
                  type="text"
                  value={edu.startYear}
                  onChange={(e) => handleChange(idx, 'startYear', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-neutral-400">End Year</label>
                <input
                  type="text"
                  value={edu.endYear}
                  onChange={(e) => handleChange(idx, 'endYear', e.target.value)}
                  className="w-full px-3 py-1.5 rounded bg-neutral-950 border border-neutral-800 text-xs text-white"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
