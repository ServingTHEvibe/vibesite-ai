import PromptLibrary from '@/components/PromptLibrary';
import { BookOpen } from 'lucide-react';

export const metadata = {
  title: 'Prompt Library — VibeSite AI',
  description: 'Pre-built website prompts for SaaS, fashion, local business, and more.',
};

export default function LibraryPage() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="py-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/3 text-white/50 text-xs font-medium mb-5">
            <BookOpen className="w-3 h-3" />
            Prompt Library
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Ready-Made Prompts
          </h1>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Copy-ready website prompts for inspiration and real projects. Adapt them in the builder.
          </p>
        </div>
        <PromptLibrary />
      </div>
    </div>
  );
}
