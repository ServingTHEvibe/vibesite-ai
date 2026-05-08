'use client';

import { motion } from 'framer-motion';
import { StyleGuide } from '@/lib/types';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface StyleGuideCardProps {
  guide: StyleGuide;
  index?: number;
  compact?: boolean;
}

export default function StyleGuideCard({ guide, index = 0, compact = false }: StyleGuideCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative rounded-2xl overflow-hidden border border-white/8 bg-white/3 backdrop-blur-sm hover:border-white/20 hover:bg-white/6 transition-colors duration-300 cursor-pointer"
    >
      {/* Color accent bar */}
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${guide.accent}, transparent)` }}
      />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div
              className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center text-lg font-black"
              style={{ background: `${guide.accent}20`, color: guide.accent }}
            >
              {guide.name.charAt(0)}
            </div>
            <h3 className="font-bold text-white text-sm leading-tight">{guide.name}</h3>
          </div>
          <motion.div
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 mt-1"
            whileHover={{ x: 2 }}
          >
            <ArrowRight className="w-4 h-4 text-white/50" />
          </motion.div>
        </div>

        {!compact && (
          <p className="text-white/50 text-xs leading-relaxed mb-4">{guide.description}</p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {guide.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full text-xs font-medium"
              style={{ background: `${guide.accent}15`, color: guide.accent }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Tools */}
        {!compact && (
          <div className="flex flex-wrap gap-1.5">
            {guide.tools.map((tool) => (
              <span key={tool} className="px-2 py-0.5 rounded bg-white/5 text-white/40 text-xs">
                {tool}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${guide.accent}08 0%, transparent 70%)` }}
      />
    </motion.div>
  );
}
