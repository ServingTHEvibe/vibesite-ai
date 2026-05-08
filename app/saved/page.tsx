'use client';

import { useState, useEffect } from 'react';
import SavedPrompts from '@/components/SavedPrompts';
import ToastContainer from '@/components/ToastContainer';
import { useToast } from '@/hooks/useToast';
import { SavedPrompt } from '@/lib/types';
import { Save, Trash2 } from 'lucide-react';

const STORAGE_KEY = 'vibesite-saved-prompts';

export default function SavedPage() {
  const [prompts, setPrompts] = useState<SavedPrompt[]>([]);
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setPrompts(JSON.parse(saved));
    } catch {}
  }, []);

  const handleDelete = (id: string) => {
    const updated = prompts.filter((p) => p.id !== id);
    setPrompts(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {}
    addToast('Prompt deleted', 'info');
  };

  const handleClearAll = () => {
    setPrompts([]);
    localStorage.removeItem(STORAGE_KEY);
    addToast('All prompts cleared', 'info');
  };

  return (
    <>
      <div className="min-h-screen pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="py-12">
            <div className="flex items-start justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center">
                    <Save className="w-5 h-5 text-violet-400" />
                  </div>
                  <h1 className="text-4xl font-black text-white tracking-tight">
                    Saved Prompts
                  </h1>
                </div>
                <p className="text-white/40 text-lg">
                  {prompts.length > 0
                    ? `${prompts.length} prompt${prompts.length !== 1 ? 's' : ''} saved locally`
                    : 'Your saved prompts will appear here'}
                </p>
              </div>
              {prompts.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white/40 hover:text-red-400 hover:bg-red-500/10 border border-white/8 hover:border-red-500/30 transition-all duration-200 flex-shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear All
                </button>
              )}
            </div>
            <SavedPrompts prompts={prompts} onDelete={handleDelete} />
          </div>
        </div>
      </div>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
}
