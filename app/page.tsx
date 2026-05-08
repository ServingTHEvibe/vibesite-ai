import Hero from '@/components/Hero';
import StyleGuideCard from '@/components/StyleGuideCard';
import PromptLibrary from '@/components/PromptLibrary';
import { styleGuides, heroStyles } from '@/lib/style-guides';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Zap, ArrowRight, Layers, FileText, BookOpen, Save } from 'lucide-react';
import LandingClient from './LandingClient';

const features = [
  {
    icon: <Layers className="w-5 h-5" />,
    title: '10-Step Builder',
    desc: 'Brand basics through output type. Every decision captured and converted into precision prompts.',
    color: '#7C3AED',
  },
  {
    icon: <FileText className="w-5 h-5" />,
    title: '8 Output Types',
    desc: 'Claude Code, Framer, Figma, 3D Hero, Video Loop, 21st.dev, Developer, or Master prompt.',
    color: '#06B6D4',
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: 'Prompt Library',
    desc: 'Pre-built prompts for SaaS, fashion, local business, and more. Copy and customize instantly.',
    color: '#EC4899',
  },
  {
    icon: <Save className="w-5 h-5" />,
    title: 'Save & Revisit',
    desc: 'All your prompts saved locally. Build a library of reusable prompts for clients and projects.',
    color: '#F59E0B',
  },
];

export default function HomePage() {
  return (
    <div>
      <Hero />

      {/* Style Guide Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/3 text-white/50 text-xs font-medium mb-4">
              <Layers className="w-3 h-3" />
              8 Visual Systems
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
              Style Guides
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Choose a proven design system. Each guide includes color palette, typography, tools, and motion direction.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {styleGuides.map((guide, i) => (
              <StyleGuideCard key={guide.name} guide={guide} index={i} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/styles"
              className="inline-flex items-center gap-2 text-white/40 hover:text-violet-400 text-sm font-medium transition-colors duration-200"
            >
              View full style guide
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Hero Styles Section */}
      <section className="py-16 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
              Hero Styles
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              Eight cinematic above-the-fold concepts. From Center 3D to Product Assembly.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {heroStyles.map((hero, i) => (
              <LandingClient key={hero.name} hero={hero} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
              Everything You Need
            </h2>
            <p className="text-white/40 text-lg">
              Premium prompt generation, built for serious builders.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="p-6 rounded-2xl border border-white/8 bg-white/3 hover:border-white/15 hover:bg-white/5 transition-all duration-300 group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${f.color}20`, color: f.color }}
                >
                  {f.icon}
                </div>
                <h3 className="font-bold text-white mb-2">{f.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prompt Library Preview */}
      <section className="py-16 px-4 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <PromptLibrary compact />
          <div className="text-center mt-8">
            <Link
              href="/library"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 text-white/60 hover:text-white hover:border-white/30 text-sm font-medium transition-all duration-200"
            >
              View full library
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-4 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-violet-600/20 to-cyan-600/20 blur-2xl" />
            <div className="relative p-12 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl">
              <h2 className="text-5xl font-black text-white tracking-tight mb-4">
                Ready to Build?
              </h2>
              <p className="text-white/50 text-lg mb-8 leading-relaxed">
                Stop wasting time writing basic prompts. Generate cinematic, production-ready website specifications in minutes.
              </p>
              <Link
                href="/builder"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold text-lg transition-all duration-300 shadow-2xl shadow-violet-600/30 hover:shadow-violet-500/50"
              >
                <Zap className="w-5 h-5" />
                Start Building Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <p className="text-white/25 text-xs mt-4">No account required · Saved locally</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="text-white/60 text-sm font-bold">VibeSite<span className="text-violet-400">AI</span></span>
          </div>
          <p className="text-white/25 text-xs text-center">
            By Serving The Vibe · Built for premium website builders
          </p>
          <div className="flex items-center gap-4">
            <Link href="/builder" className="text-white/30 hover:text-white/60 text-xs transition-colors">Builder</Link>
            <Link href="/library" className="text-white/30 hover:text-white/60 text-xs transition-colors">Library</Link>
            <Link href="/styles" className="text-white/30 hover:text-white/60 text-xs transition-colors">Styles</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
