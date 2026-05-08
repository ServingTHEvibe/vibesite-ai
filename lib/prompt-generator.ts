import { BuilderFormData } from './types';

const motionDefaults = `
MOTION DEFAULTS:
- Hover transitions: 150–250ms
- Text reveal: 400–600ms
- Card entrance: 400–600ms
- Section reveal: 600–900ms
- Hero intro: 900–1400ms
- Text stagger: 40–80ms per character
- Page transition: 600–900ms
- Premium easing: cubic-bezier(0.22, 1, 0.36, 1)
`.trim();

const performanceRules = `
PERFORMANCE RULES:
- Maximum ONE heavy 3D scene above the fold
- Lazy-load all below-fold 3D scenes
- Use WebP/AVIF for poster images
- Use WebM for video loops with MP4 fallback
- Static image fallback on mobile for 3D scenes
- Respect prefers-reduced-motion: disable animations if set
- Keep primary CTA always visible and clickable
- Never let 3D scenes or overlays block critical copy
`.trim();

function getVisualDirectionBlock(data: BuilderFormData): string {
  const styleMap: Record<string, string> = {
    'MDX Futuristic 3D': `Deep dark base with electric accents, glassmorphism panels, floating 3D objects. Heavy use of glow borders, particle fields, and spatial depth. Condensed bold display typography.`,
    'Anton Smooth Motion': `Ultra-bold Anton/Barlow Condensed typography, razor-clean dark layout, buttery smooth scroll animations. Minimal distractions, maximum typographic impact.`,
    'GT Media 3D Commerce': `Editorial product photography meets 3D commerce. Bold product reveals, luxury ecommerce hierarchy, full-bleed visuals with spatial depth.`,
    'TDS Bold Agency': `High-contrast agency aesthetic. Condensed display type, strong grid system, kinetic text animations. Red/black energy, motion-forward.`,
    'Luxury Minimal': `Extreme white space, refined serif typography, muted gold accents. Whisper-quiet animations, editorial rhythm, zero visual noise.`,
    'Clean SaaS': `Clarity-first component layout. Dashboard previews, trust-heavy social proof, clean typography, structured bento grids.`,
    'Streetwear Chaos': `Raw textured energy. Layered noise overlays, grunge touches, chaotic grid, culture-first aesthetic. Lime/black palette.`,
    'Local Business Premium': `Warm, trustworthy, conversion-optimized. Trust signals front and center, clean readable layout, strong CTAs, map integrations.`,
  };

  const colorMap: Record<string, string> = {
    'MDX Futuristic 3D': `Deep navy-black (#050510) with electric violet (#7C3AED) accents. White text (#E2E8F0). Subtle purple glow on interactive elements.`,
    'Anton Smooth Motion': `Pure black (#0F0F0F) with amber (#F59E0B) highlights. White (#FAFAFA) body text. Monochrome with single accent.`,
    'GT Media 3D Commerce': `Rich black (#111111) with hot pink (#EC4899) accents. Clean white (#F8F8F8) text. Cinematic gradient overlays.`,
    'TDS Bold Agency': `Near-black (#0D0D0D) with crimson red (#EF4444). Full white (#FFFFFF). High contrast, no gradients.`,
    'Luxury Minimal': `Warm black (#0C0C0A) with aged gold (#D4AF6A). Warm white (#F5F0E8). Maximum restraint.`,
    'Clean SaaS': `Dark zinc (#09090B) with electric blue (#3B82F6). Light zinc (#E4E4E7) text. Trust-building, clinical clarity.`,
    'Streetwear Chaos': `Pure black (#080808) with acid green (#84CC16). Off-white (#F0F0F0). Raw and confrontational.`,
    'Local Business Premium': `Warm near-black (#0F0E0C) with sunset orange (#F97316). Warm cream (#FDF8F0). Approachable, trustworthy.`,
  };

  const fontMap: Record<string, string> = {
    'MDX Futuristic 3D': 'Space Grotesk (bold headlines), Inter (body), monospace (code/data elements)',
    'Anton Smooth Motion': 'Anton or Barlow Condensed (display), Outfit (body), extreme size contrast',
    'GT Media 3D Commerce': 'Editorial Display or Editorial New (headlines), DM Sans (body)',
    'TDS Bold Agency': 'Bebas Neue or Impact (display), Grotesk (body), tight tracking on headlines',
    'Luxury Minimal': 'Cormorant Garamond italic (headlines), Futura or Outfit (body), generous spacing',
    'Clean SaaS': 'Plus Jakarta Sans (all), varied weights, clinical clarity',
    'Streetwear Chaos': 'Big Shoulders Display or Impact (headlines), grunge mono (accents)',
    'Local Business Premium': 'Outfit or Plus Jakarta Sans (all), approachable, highly legible',
  };

  return `
VISUAL DIRECTION — ${data.visualStyle}:
${styleMap[data.visualStyle] || 'Premium dark UI with cinematic design principles.'}

COLOR PALETTE${data.brandBasics.brandColors ? ` (override with brand colors: ${data.brandBasics.brandColors})` : ''}:
${colorMap[data.visualStyle] || 'Dark background with vibrant accent colors.'}

TYPOGRAPHY:
${fontMap[data.visualStyle] || 'Bold display fonts for headlines, clean sans-serif for body.'}
`.trim();
}

function getHeroBlock(data: BuilderFormData): string {
  const heroMap: Record<string, string> = {
    'Center 3D Hero': `Full-viewport centered hero. Brand name and headline centered with a floating 3D object (${data.threeDObject || 'geometric shape or product metaphor'}) spinning or floating behind the text. Particle field or ambient glow behind the 3D scene. Staggered text reveal on load (900–1400ms). Two CTAs below headline: primary (${data.brandBasics.primaryCTA || 'Get Started'}) and ghost (Learn More).`,
    'Split 3D Hero': `Split-screen layout. Left half: brand headline, subline, and CTA stack. Right half: 3D scene featuring ${data.threeDObject || 'abstract 3D object'}. Desktop: side-by-side. Mobile: stack vertically with 3D above fold. Entrance: text slides left, 3D scene fades + scales in.`,
    'Open 3D Hero': `Full-viewport immersive 3D environment. Camera moves slowly through a 3D scene featuring ${data.threeDObject || 'spatial 3D objects'}. Headline and CTA float as a glass card in the bottom-left. Minimal text, maximum visual. GSAP camera scroll on desktop.`,
    'Scroll-Reveal Hero': `Viewport-sized hero that reveals content as user scrolls. Initial state: brand name only, large and centered. On first scroll: headline fades in. Second scroll: subline and CTA. Pin the hero section for the first 200vh. GSAP ScrollTrigger for all reveals.`,
    'Horizontal Cinematic Hero': `Horizontal scroll-snap container with 3–5 widescreen cinematic panels. Panel 1: Brand identity. Panel 2: Core offer with ${data.threeDObject || '3D visual'}. Panel 3: CTA. Use CSS scroll-snap with GSAP or Framer Motion horizontal scroll. Letter-box bars on top/bottom for film aesthetic.`,
    'Video Loop Hero': `Full-viewport WebM video loop as background. Video: cinematic footage relevant to ${data.brandBasics.industry || 'the brand'} (dark, slow-motion, color-graded). Text overlay: brand headline in large bold type. Semi-transparent dark overlay (rgba 0.5) for readability. Static WebP poster on mobile.`,
    'Product Assembly Hero': `The product or logo mark (${data.threeDObject || 'brand mark'}) appears assembled piece by piece on scroll using GSAP ScrollTrigger. Each component flies in from a different angle and clicks into place. Headline appears after assembly completes. Satisfying, mechanical feel.`,
    'Exploded View Hero': `Brand's key product or icon (${data.threeDObject || '3D object'}) explodes outward into components on page load, then reassembles over 1400ms. Each fragment labeled with a key feature. After assembly, headline and CTA fade in. Dramatic and technical showcase.`,
  };

  return `
HERO CONCEPT — ${data.heroStyle}:
${heroMap[data.heroStyle] || `Premium hero section with ${data.threeDObject || '3D visual'} and brand headline.`}

3D OBJECT / METAPHOR:
Feature object: ${data.threeDObject || 'Abstract geometric shape representing brand identity'}
Build this in Spline (embed via @splinetool/react-spline), Three.js (react-three-fiber), or CSS 3D transforms depending on complexity.
On mobile: replace with a static WebP poster image of the 3D object. No performance penalty.
`.trim();
}

function getMotionBlock(data: BuilderFormData): string {
  if (!data.motionOptions.length) return '';

  const motionDetails: Record<string, string> = {
    'Framer Motion reveals': 'Section entrance: whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}',
    'GSAP scroll camera': 'GSAP ScrollTrigger: pin hero section, scrub camera position from (0,0,10) to (0,2,5) over 100vh scroll distance',
    'Product assembly': 'GSAP timeline: each part flies in from random offset (±150px), rotation (±45deg), opacity 0→1, staggered 80ms, ease: power3.out',
    'Exploded view': 'On load: parts explode outward with GSAP, random directions, then reverse/reassemble on a 1400ms delayed timeline',
    '3D rotation': 'CSS perspective + rotateY on hover (15deg), scale(1.02), transition 300ms. On mobile: disable tilt, use tap feedback instead',
    'Horizontal scroll snap': 'CSS scroll-snap-type: x mandatory on container, scroll-snap-align: start on children. Sync with GSAP ScrollTrigger for progress indicator',
    'Tilt cards': 'react-tilt or vanilla JS mousemove listener: track cursor position relative to card center, apply CSS transform rotateX/Y max ±10deg',
    '3D flip cards': 'CSS preserve-3d + backface-visibility: hidden. Hover triggers rotateY(180deg) over 600ms. Front: visual. Back: details and CTA.',
    'Cursor glow': 'Follow-cursor radial gradient (400px, accent color at 15% opacity). Use requestAnimationFrame for smooth tracking. Disable on touch.',
    'Parallax layers': 'Multiple background layers at different scroll speeds: bg image 0.3x, mid-layer 0.6x, foreground 1x. CSS custom properties updated on scroll.',
    'Video loop': 'WebM video: autoplay, muted, loop, playsInline. Poster: WebP. Mobile: show poster only. prefers-reduced-motion: replace with poster.',
    'Magnetic buttons': 'Button follows cursor when within 60px radius. CSS transform: translate(x*0.4, y*0.4). Spring physics for snap-back. Disable on mobile.',
  };

  const lines = data.motionOptions.map(opt => `- ${opt}: ${motionDetails[opt] || 'Standard smooth animation implementation'}`);

  return `
MOTION PLAN:
${lines.join('\n')}

${motionDefaults}
`.trim();
}

function getSectionFlow(data: BuilderFormData): string {
  const goalSectionMap: Record<string, string[]> = {
    'Get leads': ['Hero', 'Social proof / logos', 'Problem statement', 'Solution overview', 'How it works (3 steps)', 'Features bento grid', 'Testimonials', 'Lead capture form', 'FAQ', 'Footer'],
    'Book calls': ['Hero', 'Credibility strip', 'Who this is for', 'What you get (value props)', 'Process overview', 'Case studies / results', 'Testimonials with photos', 'Calendar booking embed', 'FAQ', 'Footer'],
    'Sell products': ['Hero', 'Product showcase (hero product)', 'Category grid', 'Featured products', 'Brand story', 'Reviews', 'Bestsellers row', 'Email capture / offer', 'Footer'],
    'Launch product': ['Hero (countdown or launch)', 'Product reveal animation', 'Key features (bento)', 'How it works', 'Early access signup', 'Social proof (waitlist count)', 'FAQ', 'Footer'],
    'Showcase portfolio': ['Hero (showreel or featured project)', 'Case studies grid', 'Services offered', 'Process', 'Testimonials', 'Awards / press', 'Contact CTA', 'Footer'],
    'Build authority': ['Hero (authority statement)', 'As seen in / press logos', 'Expertise areas', 'Featured content / blog', 'Speaking / podcast', 'Testimonials', 'Newsletter signup', 'Footer'],
    'Collect emails': ['Hero (lead magnet offer)', 'What you get (preview of lead magnet)', 'Social proof', 'Signup form (prominent)', 'About author', 'FAQ', 'Footer'],
  };

  const sections = goalSectionMap[data.websiteGoal] || ['Hero', 'Features', 'Social Proof', 'CTA', 'Footer'];

  const customSections = data.pageSections.length > 0 ? data.pageSections : [];

  return `
HOMEPAGE SECTION FLOW (Goal: ${data.websiteGoal}):
${sections.map((s, i) => `${i + 1}. ${s}`).join('\n')}
${customSections.length > 0 ? `\nADDITIONAL CUSTOM SECTIONS:\n${customSections.map(s => `- ${s}`).join('\n')}` : ''}
`.trim();
}

function getComponentBlock(data: BuilderFormData): string {
  if (!data.uiComponents.length) return '';

  const componentDetails: Record<string, string> = {
    'Navbar': 'Fixed glassmorphism navbar: logo left, nav links center, CTA right. Scroll-triggered blur + border appearance. Mobile: hamburger with full-screen overlay menu.',
    'Bento grid': '21st.dev-style asymmetric bento layout. Mix of 1x1, 1x2, 2x1, 2x2 cards. Each card has an icon, title, short description, and optional mini-animation on hover.',
    'Pricing cards': '3-column pricing cards. Most popular card: scale(1.05) + glow border. Toggle: monthly/annual (annual = 20% discount). Features list with checkmarks.',
    'Testimonials': 'Card-based testimonials with avatar, name, title, company, and 5-star rating. Framer Motion stagger entrance. Optional: marquee auto-scroll variant.',
    'FAQ accordion': 'Radix UI or custom accordion. Smooth height animation (max-height transition). Icon rotates 45deg when open. Dark glassmorphism styling.',
    'Contact form': 'Full contact form: name, email, phone, service/topic select, message textarea. Validation feedback. Loading state on submit. Success/error toast.',
    'Booking form': 'Booking form with date picker, time slot selector, service type, contact details. Integrate with Cal.com embed or Calendly widget. Confirmation step.',
    'Product cards': 'Product cards with image (hover: secondary image), name, price, variant selector, quick-add button. Loading skeleton state. Wishlist icon.',
    'Stats cards': 'Animated counter stats: number counts up on scroll reveal. Label below. Optional: icon or graph spark above. Glass card styling with glow.',
    'Gallery': 'Masonry or uniform grid gallery. Lightbox on click (custom or PhotoSwipe). Lazy-load images. Optional: filter tabs by category.',
    'Timeline': 'Vertical timeline with alternating left/right cards (desktop). Line draws in on scroll via SVG stroke-dashoffset animation. Mobile: single column.',
    'Floating dock': 'macOS-style floating dock. Icons magnify on hover using spring physics. Fixed to bottom of screen. Semi-transparent background.',
    'Animated tabs': 'Tab switcher with sliding background indicator. Content transitions: fade + slide (300ms). Mobile: scroll-snap horizontal tabs.',
    'Marquee logos': 'Infinite auto-scrolling logo strip. Grayscale logos, hover: full color. pause-on-hover. Two speeds: normal and fast. Duplicated for seamless loop.',
  };

  const lines = data.uiComponents.map(comp => `### ${comp}\n${componentDetails[comp] || 'Premium styled component with Framer Motion animations.'}`);

  return `
21ST.DEV-STYLE UI COMPONENTS:
${lines.join('\n\n')}
`.trim();
}

function getFigmaBlock(data: BuilderFormData): string {
  if (!data.figmaStyle) return '';

  const figmaMap: Record<string, string> = {
    'Dark futuristic landing page': 'Match the layout to MDX/Linear-style dark Figma templates. 12-column grid, 80px gutters desktop, 16px mobile. Component-based design tokens.',
    'Luxury product launch': 'Full-bleed imagery, centered compositions, serif display type. Inspired by Apple product page Figma templates. Generous padding (120px sections).',
    'Restaurant website': 'Warm editorial photography, menu cards, reservation CTA. Figma: food/restaurant template with booking integration and hours display.',
    'Clothing lookbook': 'Editorial grid, full-bleed models, minimal typography overlay. Figma: fashion editorial template. Masonry or pin-grid layout.',
    'SaaS dashboard landing page': 'Dashboard screenshot hero, feature bento grid, pricing table. Figma: SaaS landing template (Untitled UI or similar). Light/dark toggle.',
    'Local service business': 'Trust-first layout, service cards, contact prominently placed. Figma: local business template with map embed and review widgets.',
    'Agency portfolio': 'Case study grid, awards/press, process section. Figma: agency portfolio template. Bold typography, project hover reveals.',
    'Ecommerce product page': 'Product image gallery, specs, reviews, related products. Figma: ecommerce PDP template. Mobile-first, sticky add-to-cart.',
    'Campaign microsite': 'Single scroll page, strong narrative arc, email capture. Figma: campaign/landing template. One goal, zero distractions.',
  };

  return `
FIGMA TEMPLATE MATCHING — ${data.figmaStyle}:
${figmaMap[data.figmaStyle]}
Layout system: Auto-layout components, design tokens for colors/spacing, consistent 8px grid system.
Component library: Build reusable variants for buttons (3 sizes × 3 states), cards (hover/default), form inputs (empty/focused/error), and nav states.
`.trim();
}

function getOutputTypeHeader(outputType: string): string {
  const headers: Record<string, string> = {
    'Master Website Prompt': '# MASTER WEBSITE PROMPT\nComplete specification for the full website build.',
    'Figma Design Prompt': '# FIGMA DESIGN PROMPT\nDesign system and layout specification for Figma.',
    'Framer Motion Prompt': '# FRAMER MOTION PROMPT\nAnimation specification for Framer Motion implementation.',
    '3D Hero Prompt': '# 3D HERO PROMPT\nSpecification for the 3D hero section build.',
    'Video Loop Prompt': '# VIDEO LOOP PROMPT\nVideo production and integration specification.',
    '21st.dev Component Prompt': '# 21ST.DEV COMPONENT PROMPT\nComponent library build specification.',
    'Developer Build Prompt': '# DEVELOPER BUILD PROMPT\nTechnical implementation specification.',
    'Full Claude Code Prompt': '# FULL CLAUDE CODE PROMPT\nComplete prompt optimized for Claude Code or Cursor AI.',
  };
  return headers[outputType] || `# ${outputType.toUpperCase()}`;
}

export function generatePrompt(data: BuilderFormData): string {
  const { brandBasics, websiteGoal, visualStyle, heroStyle, outputType } = data;

  if (!brandBasics.brandName) return '';

  const lines: string[] = [];

  lines.push(getOutputTypeHeader(outputType));
  lines.push('');
  lines.push(`Generated by VibeSite AI — Serving The Vibe`);
  lines.push(`Output Type: ${outputType}`);
  lines.push('');
  lines.push('---');
  lines.push('');

  // Brand Positioning
  lines.push('## BRAND POSITIONING');
  lines.push(`Brand Name: ${brandBasics.brandName}`);
  if (brandBasics.industry) lines.push(`Industry: ${brandBasics.industry}`);
  if (brandBasics.mainOffer) lines.push(`Core Offer: ${brandBasics.mainOffer}`);
  if (brandBasics.currentSite) lines.push(`Reference Site: ${brandBasics.currentSite}`);
  lines.push('');

  // Audience
  if (brandBasics.audience) {
    lines.push('## TARGET AUDIENCE');
    lines.push(brandBasics.audience);
    lines.push('');
  }

  // Goal
  if (websiteGoal) {
    lines.push('## WEBSITE GOAL');
    lines.push(`Primary Conversion Goal: ${websiteGoal}`);
    lines.push(`Primary CTA: "${brandBasics.primaryCTA || 'Get Started'}"`);
    lines.push('');
  }

  // Visual Direction
  if (visualStyle) {
    lines.push('## ' + getVisualDirectionBlock(data));
    lines.push('');
  }

  // Section Flow
  if (websiteGoal) {
    lines.push('## ' + getSectionFlow(data));
    lines.push('');
  }

  // Hero Concept
  if (heroStyle) {
    lines.push('## ' + getHeroBlock(data));
    lines.push('');
  }

  // Motion Plan
  if (data.motionOptions.length > 0) {
    lines.push('## ' + getMotionBlock(data));
    lines.push('');
  }

  // UI Components
  if (data.uiComponents.length > 0) {
    lines.push('## ' + getComponentBlock(data));
    lines.push('');
  }

  // Figma Template
  if (data.figmaStyle) {
    lines.push('## ' + getFigmaBlock(data));
    lines.push('');
  }

  // Performance
  lines.push('## ' + performanceRules);
  lines.push('');

  // Mobile Fallback
  lines.push('## MOBILE FALLBACK RULES');
  lines.push('- Replace all 3D scenes with WebP poster images on viewport < 768px');
  lines.push('- Stack all multi-column layouts to single column');
  lines.push('- Minimum tap target: 44×44px');
  lines.push('- Sticky bottom bar: primary CTA always visible');
  lines.push('- Reduce animation complexity: fade-in only, no transforms');
  lines.push('- Test on iPhone SE (375px) as minimum viewport');
  lines.push('');

  // CTA Strategy
  lines.push('## CONVERSION CTA STRATEGY');
  lines.push(`Primary CTA: "${brandBasics.primaryCTA || 'Get Started'}" — Use on hero, after key value sections, final CTA`);
  lines.push('CTA Button: Filled, primary accent color, minimum 48px height, clear label, arrow icon →');
  lines.push('Secondary CTA: Ghost button or text link for lower-commitment action');
  lines.push('CTA placement: Hero, after features, after testimonials, page footer, sticky mobile bar');
  lines.push('');

  // Developer Notes
  lines.push('## DEVELOPER NOTES');
  lines.push('Tech Stack: Next.js 14+ (App Router), TypeScript, Tailwind CSS v3, Framer Motion, Lucide React');
  lines.push('3D: Spline (embed), React Three Fiber (r3f), or CSS 3D depending on complexity');
  lines.push('Animation: Framer Motion for React components, GSAP for timeline-based scroll animations');
  lines.push('Images: next/image with priority on above-fold, lazy below');
  lines.push('Fonts: next/font/google for zero layout shift');
  lines.push('Deploy: Vercel (recommended), Netlify, or Cloudflare Pages');
  if (brandBasics.brandColors) {
    lines.push(`Brand Colors: ${brandBasics.brandColors} — use as CSS custom properties in tailwind.config.js`);
  }
  lines.push('');
  lines.push('---');
  lines.push(`*Prompt generated by VibeSite AI — vibesiteai.com*`);

  return lines.join('\n');
}
