export interface BrandBasics {
  brandName: string;
  industry: string;
  audience: string;
  mainOffer: string;
  primaryCTA: string;
  currentSite: string;
  brandColors: string;
}

export type WebsiteGoal =
  | 'Get leads'
  | 'Book calls'
  | 'Sell products'
  | 'Launch product'
  | 'Showcase portfolio'
  | 'Build authority'
  | 'Collect emails';

export type VisualStyle =
  | 'MDX Futuristic 3D'
  | 'Anton Smooth Motion'
  | 'GT Media 3D Commerce'
  | 'TDS Bold Agency'
  | 'Luxury Minimal'
  | 'Clean SaaS'
  | 'Streetwear Chaos'
  | 'Local Business Premium';

export type HeroStyle =
  | 'Center 3D Hero'
  | 'Split 3D Hero'
  | 'Open 3D Hero'
  | 'Scroll-Reveal Hero'
  | 'Horizontal Cinematic Hero'
  | 'Video Loop Hero'
  | 'Product Assembly Hero'
  | 'Exploded View Hero';

export type MotionOption =
  | 'Framer Motion reveals'
  | 'GSAP scroll camera'
  | 'Product assembly'
  | 'Exploded view'
  | '3D rotation'
  | 'Horizontal scroll snap'
  | 'Tilt cards'
  | '3D flip cards'
  | 'Cursor glow'
  | 'Parallax layers'
  | 'Video loop'
  | 'Magnetic buttons';

export type UIComponent =
  | 'Navbar'
  | 'Bento grid'
  | 'Pricing cards'
  | 'Testimonials'
  | 'FAQ accordion'
  | 'Contact form'
  | 'Booking form'
  | 'Product cards'
  | 'Stats cards'
  | 'Gallery'
  | 'Timeline'
  | 'Floating dock'
  | 'Animated tabs'
  | 'Marquee logos';

export type FigmaStyle =
  | 'Dark futuristic landing page'
  | 'Luxury product launch'
  | 'Restaurant website'
  | 'Clothing lookbook'
  | 'SaaS dashboard landing page'
  | 'Local service business'
  | 'Agency portfolio'
  | 'Ecommerce product page'
  | 'Campaign microsite';

export type OutputType =
  | 'Master Website Prompt'
  | 'Figma Design Prompt'
  | 'Framer Motion Prompt'
  | '3D Hero Prompt'
  | 'Video Loop Prompt'
  | '21st.dev Component Prompt'
  | 'Developer Build Prompt'
  | 'Full Claude Code Prompt';

export interface BuilderFormData {
  // Step 1
  brandBasics: BrandBasics;
  // Step 2
  websiteGoal: WebsiteGoal | '';
  // Step 3
  visualStyle: VisualStyle | '';
  // Step 4
  heroStyle: HeroStyle | '';
  // Step 5
  threeDObject: string;
  // Step 6
  motionOptions: MotionOption[];
  // Step 7
  pageSections: string[];
  // Step 8
  uiComponents: UIComponent[];
  // Step 9
  figmaStyle: FigmaStyle | '';
  // Step 10
  outputType: OutputType | '';
}

export interface SavedPrompt {
  id: string;
  title: string;
  prompt: string;
  outputType: OutputType | '';
  visualStyle: VisualStyle | '';
  createdAt: string;
  formData: BuilderFormData;
}

export interface StyleGuide {
  name: VisualStyle;
  description: string;
  tags: string[];
  accent: string;
  bg: string;
  textColor: string;
  tools: string[];
}
