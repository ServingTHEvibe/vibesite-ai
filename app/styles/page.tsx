import StyleGuideCard from '@/components/StyleGuideCard';
import { styleGuides, heroStyles } from '@/lib/style-guides';
import { Layers } from 'lucide-react';

export const metadata = {
  title: 'Style Guide — VibeSite AI',
  description: 'Eight visual design systems for premium website builds.',
};

const motionDefaults = [
  { label: 'Hover transition', value: '150–250ms' },
  { label: 'Text reveal', value: '400–600ms' },
  { label: 'Card entrance', value: '400–600ms' },
  { label: 'Section reveal', value: '600–900ms' },
  { label: 'Hero intro', value: '900–1400ms' },
  { label: 'Text stagger', value: '40–80ms' },
  { label: 'Page transition', value: '600–900ms' },
  { label: 'Premium easing', value: 'cubic-bezier(0.22, 1, 0.36, 1)' },
];

const performanceRules = [
  'One heavy 3D scene max above the fold',
  'Lazy-load all below-fold 3D scenes',
  'WebP/AVIF for all poster images',
  'WebM video loops with MP4 fallback',
  'Static fallback on mobile for 3D',
  'Respect prefers-reduced-motion',
  'Keep CTA always visible and clickable',
  'Never block copy with 3D overlays',
];

export default function StylesPage() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="py-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/3 text-white/50 text-xs font-medium mb-5">
            <Layers className="w-3 h-3" />
            8 Visual Systems
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Style Guide
          </h1>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Eight proven visual design systems, each with color palette, typography direction, and recommended tools.
          </p>
        </div>

        {/* Style cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-20">
          {styleGuides.map((guide, i) => (
            <StyleGuideCard key={guide.name} guide={guide} index={i} />
          ))}
        </div>

        {/* Hero Styles */}
        <section className="mb-20">
          <h2 className="text-3xl font-black text-white tracking-tight mb-2">Hero Styles</h2>
          <p className="text-white/40 mb-8">Eight cinematic above-the-fold concepts for premium sites.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {heroStyles.map((hero, i) => (
              <div
                key={hero.name}
                className="p-5 rounded-2xl border border-white/8 bg-white/3 hover:border-violet-500/30 hover:bg-violet-500/5 transition-colors duration-300"
              >
                <div className="text-3xl mb-3">{hero.icon}</div>
                <h3 className="font-bold text-white text-sm mb-2">{hero.name}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{hero.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Motion Defaults + Performance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          <div className="p-6 rounded-2xl border border-white/8 bg-white/3">
            <h3 className="font-bold text-white mb-4">Motion Defaults</h3>
            <div className="space-y-2.5">
              {motionDefaults.map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-white/50 text-sm">{label}</span>
                  <span className="text-violet-300 text-xs font-mono bg-violet-500/10 px-2 py-0.5 rounded">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-white/8 bg-white/3">
            <h3 className="font-bold text-white mb-4">Performance Rules</h3>
            <ul className="space-y-2">
              {performanceRules.map((rule) => (
                <li key={rule} className="flex items-start gap-2 text-sm text-white/50">
                  <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
