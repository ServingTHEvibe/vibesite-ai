'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Trash2, Clock, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import { SavedPrompt } from '@/lib/types';
import Link from 'next/link';

interface SavedPromptsProps {
  prompts: SavedPrompt[];
  onDelete: (id: string) => void;
}

function PromptCard({ prompt, onDelete, index }: { prompt: SavedPrompt; onDelete: (id: string) => void; index: number }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const date = new Date(prompt.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/8 bg-white/3 backdrop-blur-sm overflow-hidden"
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-semibold text-white text-sm truncate">{prompt.title}</h3>
            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
              {prompt.outputType && (
                <span className="px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 text-xs font-medium">
                  {prompt.outputType}
                </span>
              )}
              {prompt.visualStyle && (
                <span className="px-2 py-0.5 rounded-full bg-white/8 text-white/50 text-xs">
                  {prompt.visualStyle}
                </span>
              )}
              <span className="flex items-center gap-1 text-white/30 text-xs">
                <Clock className="w-3 h-3" />
                {date}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              onClick={handleCopy}
              className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/8 transition-all duration-200"
              title="Copy prompt"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => onDelete(prompt.id)}
              className="p-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setExpanded(!expanded)}
              className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/8 transition-all duration-200"
            >
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="border-t border-white/5 px-5 py-4 max-h-72 overflow-y-auto custom-scrollbar">
              <pre className="text-xs text-white/50 font-mono whitespace-pre-wrap leading-relaxed">
                {prompt.prompt}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function SavedPrompts({ prompts, onDelete }: SavedPromptsProps) {
  if (prompts.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-5">
          <Zap className="w-7 h-7 text-white/20" />
        </div>
        <h3 className="text-white/40 font-semibold mb-2">No saved prompts yet</h3>
        <p className="text-white/25 text-sm mb-6">Build and save your first prompt to see it here</p>
        <Link
          href="/builder"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all duration-200"
        >
          <Zap className="w-4 h-4" />
          Open Builder
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {prompts.map((prompt, i) => (
          <PromptCard
            key={prompt.id}
            prompt={prompt}
            onDelete={onDelete}
            index={i}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
