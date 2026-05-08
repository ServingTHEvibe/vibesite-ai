'use client';

import { useState, useEffect } from 'react';
import BuilderForm, { defaultFormData } from '@/components/BuilderForm';
import PromptPreview from '@/components/PromptPreview';
import ToastContainer from '@/components/ToastContainer';
import { useToast } from '@/hooks/useToast';
import { BuilderFormData, SavedPrompt } from '@/lib/types';

const STORAGE_KEY = 'vibesite-saved-prompts';
const FORM_KEY = 'vibesite-form-draft';

export default function BuilderPage() {
  const [formData, setFormData] = useState<BuilderFormData>(defaultFormData);
  const { toasts, addToast, removeToast } = useToast();

  // Load draft from localStorage
  useEffect(() => {
    try {
      const draft = localStorage.getItem(FORM_KEY);
      if (draft) setFormData(JSON.parse(draft));
    } catch {}
  }, []);

  // Save draft to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(FORM_KEY, JSON.stringify(formData));
    } catch {}
  }, [formData]);

  const handleSave = (prompt: SavedPrompt) => {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as SavedPrompt[];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([prompt, ...existing]));
      addToast('Prompt saved!', 'success');
    } catch {
      addToast('Failed to save prompt', 'error');
    }
  };

  const handleClear = () => {
    setFormData(defaultFormData);
    localStorage.removeItem(FORM_KEY);
    addToast('Form cleared', 'info');
  };

  return (
    <>
      <div className="min-h-screen pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="py-10 text-center">
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              Prompt Builder
            </h1>
            <p className="text-white/40 text-lg">
              10 steps. Cinematic output. Ready for Claude Code, Cursor, Framer, and beyond.
            </p>
          </div>

          {/* Two-panel layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Builder panel */}
            <div className="rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-6 lg:h-[calc(100vh-200px)] lg:sticky lg:top-24 flex flex-col">
              <BuilderForm formData={formData} onChange={setFormData} />
            </div>

            {/* Preview panel */}
            <div className="space-y-4">
              <PromptPreview
                formData={formData}
                onSave={handleSave}
                onClear={handleClear}
              />

              {/* Tips */}
              <div className="p-4 rounded-2xl border border-white/5 bg-white/2">
                <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">Pro Tips</h3>
                <ul className="space-y-2">
                  {[
                    'Fill all 10 steps for the most complete prompt output',
                    'Use "Full Claude Code Prompt" for the most detailed build specs',
                    'Save multiple prompts to compare different visual directions',
                    'Copy your prompt directly into Claude Code, Cursor, or Lovable',
                  ].map((tip) => (
                    <li key={tip} className="flex items-start gap-2 text-xs text-white/35">
                      <span className="text-violet-400 mt-0.5">→</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
}
