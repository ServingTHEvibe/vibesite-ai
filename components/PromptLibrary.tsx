'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, BookOpen } from 'lucide-react';
import { promptLibraryItems } from '@/lib/style-guides';

interface PromptLibraryProps {
  compact?: boolean;
}

function LibraryCard({ item, index }: { item: typeof promptLibraryItems[0]; index: number }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(item.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/8 bg-white/3 backdrop-blur-sm overflow-hidden group hover:border-white/15 transition-colors duration-300"
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-white text-sm">{item.title}</h3>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className="px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 text-xs font-medium">
                {item.outputType}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white/8 text-white/50 text-xs">
                {item.visualStyle}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {item.tags.map((tag) => (
                <span key={tag} className="px-1.5 py-0.5 rounded bg-white/5 text-white/35 text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all duration-200 flex-shrink-0"
          >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 text-xs text-white/40 hover:text-violet-400 transition-colors duration-200 font-medium"
        >
          {expanded ? 'Hide preview ↑' : 'Preview prompt ↓'}
        </button>
      </div>

      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="border-t border-white/5"
        >
          <div className="px-5 py-4 max-h-64 overflow-y-auto custom-scrollbar">
            <pre className="text-xs text-white/50 font-mono whitespace-pre-wrap leading-relaxed">
              {item.prompt}
            </pre>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function PromptLibrary({ compact = false }: PromptLibraryProps) {
  const items = compact ? promptLibraryItems.slice(0, 3) : promptLibraryItems;

  return (
    <div>
      {!compact && (
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Prompt Library</h2>
            <p className="text-sm text-white/40">Copy-ready prompts for inspiration</p>
          </div>
        </div>
      )}
      <div className="space-y-3">
        {items.map((item, i) => (
          <LibraryCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}
