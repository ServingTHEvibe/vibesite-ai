'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, ChevronLeft, Check, Palette, Target, Layers, Zap,
  Box, Play, LayoutGrid, Cpu, Image, FileText
} from 'lucide-react';
import {
  BuilderFormData, WebsiteGoal, VisualStyle, HeroStyle,
  MotionOption, UIComponent, FigmaStyle, OutputType
} from '@/lib/types';
import { styleGuides } from '@/lib/style-guides';

const TOTAL_STEPS = 10;

const defaultFormData: BuilderFormData = {
  brandBasics: {
    brandName: '',
    industry: '',
    audience: '',
    mainOffer: '',
    primaryCTA: '',
    currentSite: '',
    brandColors: '',
  },
  websiteGoal: '',
  visualStyle: '',
  heroStyle: '',
  threeDObject: '',
  motionOptions: [],
  pageSections: [],
  uiComponents: [],
  figmaStyle: '',
  outputType: '',
};

const websiteGoals: WebsiteGoal[] = [
  'Get leads', 'Book calls', 'Sell products', 'Launch product',
  'Showcase portfolio', 'Build authority', 'Collect emails',
];

const visualStyles: VisualStyle[] = [
  'MDX Futuristic 3D', 'Anton Smooth Motion', 'GT Media 3D Commerce', 'TDS Bold Agency',
  'Luxury Minimal', 'Clean SaaS', 'Streetwear Chaos', 'Local Business Premium',
];

const heroStyles: HeroStyle[] = [
  'Center 3D Hero', 'Split 3D Hero', 'Open 3D Hero', 'Scroll-Reveal Hero',
  'Horizontal Cinematic Hero', 'Video Loop Hero', 'Product Assembly Hero', 'Exploded View Hero',
];

const motionOptions: MotionOption[] = [
  'Framer Motion reveals', 'GSAP scroll camera', 'Product assembly', 'Exploded view',
  '3D rotation', 'Horizontal scroll snap', 'Tilt cards', '3D flip cards',
  'Cursor glow', 'Parallax layers', 'Video loop', 'Magnetic buttons',
];

const defaultSections = [
  'Hero', 'Features', 'How it works', 'Testimonials', 'Pricing', 'FAQ', 'CTA', 'Footer',
  'Stats', 'Case studies', 'Team', 'Press logos', 'Blog/Resources', 'Contact',
];

const uiComponents: UIComponent[] = [
  'Navbar', 'Bento grid', 'Pricing cards', 'Testimonials', 'FAQ accordion',
  'Contact form', 'Booking form', 'Product cards', 'Stats cards', 'Gallery',
  'Timeline', 'Floating dock', 'Animated tabs', 'Marquee logos',
];

const figmaStyles: FigmaStyle[] = [
  'Dark futuristic landing page', 'Luxury product launch', 'Restaurant website',
  'Clothing lookbook', 'SaaS dashboard landing page', 'Local service business',
  'Agency portfolio', 'Ecommerce product page', 'Campaign microsite',
];

const outputTypes: OutputType[] = [
  'Master Website Prompt', 'Figma Design Prompt', 'Framer Motion Prompt', '3D Hero Prompt',
  'Video Loop Prompt', '21st.dev Component Prompt', 'Developer Build Prompt', 'Full Claude Code Prompt',
];

const stepConfig = [
  { label: 'Brand', icon: Palette, title: 'Brand Basics', subtitle: 'Tell us about your brand' },
  { label: 'Goal', icon: Target, title: 'Website Goal', subtitle: 'What should this site achieve?' },
  { label: 'Style', icon: Layers, title: 'Visual Style Guide', subtitle: 'Choose your design direction' },
  { label: 'Hero', icon: Image, title: 'Hero Style', subtitle: 'How does your above-the-fold look?' },
  { label: '3D', icon: Box, title: '3D Object / Metaphor', subtitle: 'What 3D element anchors your brand?' },
  { label: 'Motion', icon: Play, title: 'Motion & Interaction', subtitle: 'Choose your animation stack' },
  { label: 'Sections', icon: LayoutGrid, title: 'Page Sections', subtitle: 'Select your page structure' },
  { label: 'UI', icon: Cpu, title: 'UI Components', subtitle: 'Pick your component library' },
  { label: 'Figma', icon: Image, title: 'Figma Template Style', subtitle: 'Match your Figma layout' },
  { label: 'Output', icon: FileText, title: 'Output Type', subtitle: 'What prompt do you need?' },
];

function ToggleChip({
  label, selected, onClick,
}: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
        selected
          ? 'bg-violet-600/30 border-violet-500/60 text-violet-200'
          : 'bg-white/5 border-white/10 text-white/50 hover:border-white/20 hover:text-white/80'
      }`}
    >
      {label}
    </button>
  );
}

function SelectCard({
  label, selected, onClick, description,
}: { label: string; selected: boolean; onClick: () => void; description?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
        selected
          ? 'bg-violet-600/20 border-violet-500/60 text-white'
          : 'bg-white/3 border-white/8 text-white/60 hover:border-white/20 hover:text-white/80 hover:bg-white/5'
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-medium text-sm">{label}</span>
        {selected && (
          <div className="w-5 h-5 rounded-full bg-violet-500 flex items-center justify-center flex-shrink-0">
            <Check className="w-3 h-3 text-white" />
          </div>
        )}
      </div>
      {description && <p className="text-xs text-white/40 mt-1 leading-relaxed">{description}</p>}
    </button>
  );
}

interface BuilderFormProps {
  formData: BuilderFormData;
  onChange: (data: BuilderFormData) => void;
}

export default function BuilderForm({ formData, onChange }: BuilderFormProps) {
  const [step, setStep] = useState(0);

  const update = (partial: Partial<BuilderFormData>) => onChange({ ...formData, ...partial });

  const toggleArray = <T extends string>(arr: T[], value: T): T[] =>
    arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];

  const canProceed = () => {
    switch (step) {
      case 0: return !!formData.brandBasics.brandName.trim();
      case 1: return !!formData.websiteGoal;
      case 2: return !!formData.visualStyle;
      case 3: return !!formData.heroStyle;
      case 4: return true;
      case 5: return formData.motionOptions.length > 0;
      case 6: return formData.pageSections.length > 0;
      case 7: return formData.uiComponents.length > 0;
      case 8: return !!formData.figmaStyle;
      case 9: return !!formData.outputType;
      default: return true;
    }
  };

  const stepVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            {[
              { key: 'brandName', label: 'Brand Name *', placeholder: 'e.g. Apex Studios', required: true },
              { key: 'industry', label: 'Industry', placeholder: 'e.g. Creative Agency, SaaS, Fitness' },
              { key: 'audience', label: 'Target Audience', placeholder: 'e.g. Entrepreneurs aged 25-45 who need...' },
              { key: 'mainOffer', label: 'Main Offer', placeholder: 'e.g. Done-for-you brand websites in 7 days' },
              { key: 'primaryCTA', label: 'Primary CTA Text', placeholder: 'e.g. Book a Call, Get Started, Shop Now' },
              { key: 'currentSite', label: 'Current Site / Instagram', placeholder: 'e.g. yoursite.com or @handle' },
              { key: 'brandColors', label: 'Brand Colors', placeholder: 'e.g. #7C3AED, #0A0A0F, white' },
            ].map(({ key, label, placeholder, required }) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">
                  {label}
                </label>
                <input
                  type="text"
                  value={formData.brandBasics[key as keyof typeof formData.brandBasics]}
                  onChange={(e) =>
                    update({ brandBasics: { ...formData.brandBasics, [key]: e.target.value } })
                  }
                  placeholder={placeholder}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-violet-500/60 focus:bg-white/8 transition-all duration-200"
                />
              </div>
            ))}
          </div>
        );

      case 1:
        return (
          <div className="grid grid-cols-1 gap-2">
            {websiteGoals.map((goal) => (
              <SelectCard
                key={goal}
                label={goal}
                selected={formData.websiteGoal === goal}
                onClick={() => update({ websiteGoal: goal })}
              />
            ))}
          </div>
        );

      case 2:
        return (
          <div className="grid grid-cols-1 gap-2">
            {visualStyles.map((style) => {
              const guide = styleGuides.find((g) => g.name === style);
              return (
                <SelectCard
                  key={style}
                  label={style}
                  selected={formData.visualStyle === style}
                  onClick={() => update({ visualStyle: style })}
                  description={guide?.description}
                />
              );
            })}
          </div>
        );

      case 3:
        return (
          <div className="grid grid-cols-1 gap-2">
            {heroStyles.map((hero) => (
              <SelectCard
                key={hero}
                label={hero}
                selected={formData.heroStyle === hero}
                onClick={() => update({ heroStyle: hero })}
              />
            ))}
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <p className="text-sm text-white/50 leading-relaxed">
              Describe the 3D object, scene, or visual metaphor that will anchor your brand. This becomes the hero 3D element and visual identity driver.
            </p>
            <div>
              <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">
                3D Object / Metaphor
              </label>
              <textarea
                value={formData.threeDObject}
                onChange={(e) => update({ threeDObject: e.target.value })}
                placeholder="e.g. A glowing crystal orb that fragments and reassembles on scroll, representing data transformation. Or: An abstract 3D logo mark built from geometric shapes that orbit the brand name."
                rows={5}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-violet-500/60 transition-all duration-200 resize-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['Floating sphere', 'Fragmented logo', 'Product model', 'Abstract geometry', 'Neural network', 'Crystal/gem', 'Fluid simulation', 'Particle field'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => update({ threeDObject: preset })}
                  className="px-3 py-2 rounded-xl text-xs font-medium bg-white/5 border border-white/8 text-white/50 hover:border-violet-500/40 hover:text-violet-300 transition-all duration-200 text-left"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="flex flex-wrap gap-2">
            {motionOptions.map((option) => (
              <ToggleChip
                key={option}
                label={option}
                selected={formData.motionOptions.includes(option)}
                onClick={() => update({ motionOptions: toggleArray(formData.motionOptions, option) })}
              />
            ))}
          </div>
        );

      case 6:
        return (
          <div className="flex flex-wrap gap-2">
            {defaultSections.map((section) => (
              <ToggleChip
                key={section}
                label={section}
                selected={formData.pageSections.includes(section)}
                onClick={() => update({ pageSections: toggleArray(formData.pageSections, section) })}
              />
            ))}
          </div>
        );

      case 7:
        return (
          <div className="flex flex-wrap gap-2">
            {uiComponents.map((comp) => (
              <ToggleChip
                key={comp}
                label={comp}
                selected={formData.uiComponents.includes(comp)}
                onClick={() => update({ uiComponents: toggleArray(formData.uiComponents, comp) })}
              />
            ))}
          </div>
        );

      case 8:
        return (
          <div className="grid grid-cols-1 gap-2">
            {figmaStyles.map((style) => (
              <SelectCard
                key={style}
                label={style}
                selected={formData.figmaStyle === style}
                onClick={() => update({ figmaStyle: style })}
              />
            ))}
          </div>
        );

      case 9:
        return (
          <div className="grid grid-cols-1 gap-2">
            {outputTypes.map((type) => (
              <SelectCard
                key={type}
                label={type}
                selected={formData.outputType === type}
                onClick={() => update({ outputType: type })}
              />
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Step progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-white/40 font-mono">
            Step {step + 1} / {TOTAL_STEPS}
          </span>
          <span className="text-xs text-white/40">
            {Math.round(((step + 1) / TOTAL_STEPS) * 100)}% complete
          </span>
        </div>
        <div className="h-1 bg-white/8 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"
            animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        {/* Step pills */}
        <div className="flex gap-1 mt-3 overflow-x-auto pb-1">
          {stepConfig.map((s, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`flex-shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                i === step
                  ? 'bg-violet-600/30 text-violet-300 border border-violet-500/40'
                  : i < step
                  ? 'bg-white/8 text-white/60'
                  : 'text-white/25'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Step header */}
      <div className="mb-5">
        <h2 className="text-xl font-bold text-white">{stepConfig[step].title}</h2>
        <p className="text-sm text-white/40 mt-0.5">{stepConfig[step].subtitle}</p>
      </div>

      {/* Step content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-5 mt-5 border-t border-white/8">
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200 hover:bg-white/5"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        {step < TOTAL_STEPS - 1 ? (
          <button
            onClick={() => setStep(Math.min(TOTAL_STEPS - 1, step + 1))}
            disabled={!canProceed()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-all duration-200 shadow-lg shadow-violet-600/25"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => {}}
            disabled={!canProceed()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-all duration-200 shadow-lg shadow-violet-600/25"
          >
            <Zap className="w-4 h-4" />
            Generate Prompt
          </button>
        )}
      </div>
    </div>
  );
}

export { defaultFormData };
