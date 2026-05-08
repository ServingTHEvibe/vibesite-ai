'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Save, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { BuilderFormData, SavedPrompt } from '@/lib/types';
import { generatePrompt } from '@/lib/prompt-generator';

interface PromptPreviewProps {
  formData: BuilderFormData;
  onSave?: (prompt: SavedPrompt) => void;
  onClear?: () => void;
}

export default function PromptPreview({ formData, onSave, onClear }: PromptPreviewProps) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [expanded, setExpanded] = useState(true);

  const prompt = generatePrompt(formData);
  const hasContent = !!formData.brandBasics.brandName;

  const handleCopy = async () => {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    if (!prompt || !onSave) return;
    const saved: SavedPrompt = {
      id: `prompt-${Date.now()}`,
      title: formData.brandBasics.brandName
        ? `${formData.brandBasics.brandName} — ${formData.outputType || 'Website Prompt'}`
        : 'Untitled Prompt',
      prompt,
      outputType: formData.outputType,
      visualStyle: formData.visualStyle,
      createdAt: new Date().toISOString(),
      formData,
    };
    onSave(saved);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <span className="text-white/40 text-xs font-mono">
            {hasContent ? 'prompt_output.md' : 'waiting_for_input.md'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onClear && hasContent && (
            <button
              onClick={onClear}
              className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
              title="Clear form"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          {onSave && hasContent && (
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 bg-violet-600/20 text-violet-300 hover:bg-violet-600/40"
            >
              {saved ? <Check className="w-3 h-3" /> : <Save className="w-3 h-3" />}
              {saved ? 'Saved!' : 'Save'}
            </button>
          )}
          {hasContent && (
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 bg-white/8 text-white/70 hover:bg-white/15 hover:text-white"
            >
              {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          )}
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1.5 rounded-lg text-white/30 hover:text-white/60 transition-all duration-200"
          >
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="p-5 max-h-[500px] overflow-y-auto custom-scrollbar">
              {hasContent && prompt ? (
                <pre className="text-xs text-white/70 font-mono whitespace-pre-wrap leading-relaxed">
                  {prompt}
                </pre>
              ) : (
                <div className="py-12 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <p className="text-white/30 text-sm">
                    Fill in the builder form to generate your premium prompt
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
