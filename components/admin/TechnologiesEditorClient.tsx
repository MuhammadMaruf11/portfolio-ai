'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { Technology } from '@/lib/cms/types';

interface TechnologiesEditorClientProps {
  initialTechnologies: Technology[];
}

export function TechnologiesEditorClient({ initialTechnologies }: TechnologiesEditorClientProps) {
  const router = useRouter();
  const [techList, setTechList] = useState<Technology[]>(initialTechnologies);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleAdd = () => {
    const newTech: Technology = {
      id: `tech-${Date.now()}`,
      name: 'New Technology',
      category: 'frontend',
      proficiency: 'Proficient',
      featured: true,
      description: 'Used across production applications.',
      sortOrder: techList.length + 1,
    };
    setTechList([newTech, ...techList]);
  };

  const handleChange = (index: number, field: keyof Technology, value: any) => {
    const updated = [...techList];
    updated[index] = { ...updated[index], [field]: value };
    setTechList(updated);
  };

  const handleRemove = (index: number) => {
    setTechList(techList.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccess(false);
    setError('');

    try {
      const res = await fetch('/api/cms/technologies', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(techList),
      });

      if (!res.ok) throw new Error('Failed to save technologies');

      setSuccess(true);
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Error saving technologies');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase font-mono">
            Technologies & Technical Matrix
          </h1>
          <p className="text-xs text-neutral-400">
            Configure skills, categories, proficiency ratings, and context notes across the stack.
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
            <span>Add Technology</span>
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {techList.map((tech, idx) => (
          <div
            key={tech.id}
            className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/60 space-y-3"
          >
            <div className="flex items-center justify-between pb-2 border-b border-neutral-800/80">
              <input
                type="text"
                value={tech.name}
                onChange={(e) => handleChange(idx, 'name', e.target.value)}
                className="font-bold text-xs bg-neutral-950 px-2 py-1 rounded text-white border border-neutral-800"
              />
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="text-neutral-500 hover:text-red-400 p-1"
                title="Remove"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-neutral-500">Category</label>
                <select
                  value={tech.category}
                  onChange={(e) => handleChange(idx, 'category', e.target.value as any)}
                  className="w-full px-2 py-1 rounded bg-neutral-950 border border-neutral-800 text-[11px] text-neutral-200"
                >
                  <option value="frontend">Frontend</option>
                  <option value="backend">Backend</option>
                  <option value="database">Database</option>
                  <option value="mobile">Mobile</option>
                  <option value="ai_agentic">AI / Agentic</option>
                  <option value="infrastructure">Infrastructure</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-neutral-500">Proficiency</label>
                <select
                  value={tech.proficiency}
                  onChange={(e) => handleChange(idx, 'proficiency', e.target.value as any)}
                  className="w-full px-2 py-1 rounded bg-neutral-950 border border-neutral-800 text-[11px] text-neutral-200"
                >
                  <option value="Proficient">Proficient</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Familiar">Familiar</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono text-neutral-500">Context Note</label>
              <textarea
                rows={2}
                value={tech.description || ''}
                onChange={(e) => handleChange(idx, 'description', e.target.value)}
                placeholder="Architectural role or depth..."
                className="w-full px-2 py-1 rounded bg-neutral-950 border border-neutral-800 text-[11px] text-neutral-300 resize-none"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
