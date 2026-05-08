import { StyleGuide } from './types';

export const styleGuides: StyleGuide[] = [
  {
    name: 'MDX Futuristic 3D',
    description: 'Dark-mode cinematic UI with floating 3D objects, glowing accents, and deep spatial depth. Ideal for tech, AI, and crypto brands.',
    tags: ['Dark', '3D', 'Glow', 'Cinematic'],
    accent: '#7C3AED',
    bg: '#0A0A0F',
    textColor: '#E2E8F0',
    tools: ['Spline', 'Three.js', 'GSAP', 'Framer Motion'],
  },
  {
    name: 'Anton Smooth Motion',
    description: 'Bold Anton typography with ultra-smooth scroll animations and clean white space. Minimal but powerful.',
    tags: ['Bold Type', 'Smooth', 'Minimal', 'Scroll'],
    accent: '#F59E0B',
    bg: '#0F0F0F',
    textColor: '#FAFAFA',
    tools: ['Framer Motion', 'GSAP', 'Lenis'],
  },
  {
    name: 'GT Media 3D Commerce',
    description: 'Product-forward 3D commerce design with editorial photography, bold product reveals, and luxury ecommerce feel.',
    tags: ['Commerce', 'Editorial', '3D', 'Luxury'],
    accent: '#EC4899',
    bg: '#111111',
    textColor: '#F8F8F8',
    tools: ['Spline', 'Framer', 'Three.js'],
  },
  {
    name: 'TDS Bold Agency',
    description: 'High-contrast agency aesthetic with condensed display type, strong grid systems, and kinetic typography.',
    tags: ['Agency', 'Bold', 'Kinetic', 'Grid'],
    accent: '#EF4444',
    bg: '#0D0D0D',
    textColor: '#FFFFFF',
    tools: ['GSAP', 'Framer Motion', 'SplitType'],
  },
  {
    name: 'Luxury Minimal',
    description: 'Refined white space, serif typography, muted golds, and whisper-quiet animations for premium brands.',
    tags: ['Luxury', 'Minimal', 'Serif', 'Gold'],
    accent: '#D4AF6A',
    bg: '#0C0C0A',
    textColor: '#F5F0E8',
    tools: ['Framer Motion', 'Lenis', 'CSS Variables'],
  },
  {
    name: 'Clean SaaS',
    description: 'Clarity-first SaaS design with component-heavy layouts, dashboard previews, and trust-building social proof.',
    tags: ['SaaS', 'Clean', 'Trust', 'Components'],
    accent: '#3B82F6',
    bg: '#09090B',
    textColor: '#E4E4E7',
    tools: ['Tailwind', 'Radix UI', 'Framer Motion'],
  },
  {
    name: 'Streetwear Chaos',
    description: 'Raw energy, layered textures, grunge overlays, and chaotic grid layouts for fashion-forward and culture brands.',
    tags: ['Streetwear', 'Texture', 'Chaos', 'Culture'],
    accent: '#84CC16',
    bg: '#080808',
    textColor: '#F0F0F0',
    tools: ['GSAP', 'Canvas', 'CSS Blend Modes'],
  },
  {
    name: 'Local Business Premium',
    description: 'Warm, trustworthy, and conversion-optimized for local services with map integrations and booking flows.',
    tags: ['Local', 'Warm', 'Conversion', 'Trust'],
    accent: '#F97316',
    bg: '#0F0E0C',
    textColor: '#FDF8F0',
    tools: ['Framer Motion', 'Google Maps', 'Cal.com'],
  },
];

export const heroStyles = [
  {
    name: 'Center 3D Hero',
    description: 'Centered headline with a floating 3D object spinning behind it. Maximum visual impact.',
    icon: '⬤',
  },
  {
    name: 'Split 3D Hero',
    description: 'Left-side copy, right-side 3D scene. Editorial feel with spatial depth.',
    icon: '◫',
  },
  {
    name: 'Open 3D Hero',
    description: 'Full-viewport 3D environment with floating text overlay. Immersive and cinematic.',
    icon: '◻',
  },
  {
    name: 'Scroll-Reveal Hero',
    description: 'Content reveals as the user scrolls. Creates anticipation and engagement.',
    icon: '↓',
  },
  {
    name: 'Horizontal Cinematic Hero',
    description: 'Horizontal scroll-snap with widescreen cinematic panels. Premium film aesthetic.',
    icon: '⇢',
  },
  {
    name: 'Video Loop Hero',
    description: 'Background WebM video loop with text and CTA overlay. High-production feel.',
    icon: '▶',
  },
  {
    name: 'Product Assembly Hero',
    description: '3D product assembles itself on scroll. Perfect for hardware, apps, or physical products.',
    icon: '◈',
  },
  {
    name: 'Exploded View Hero',
    description: 'Product explodes into parts, then reassembles. Dramatic and technical showcase.',
    icon: '✦',
  },
];

export const promptLibraryItems = [
  {
    id: 'lib-1',
    title: 'AI SaaS Dark Landing Page',
    outputType: 'Full Claude Code Prompt',
    visualStyle: 'MDX Futuristic 3D',
    tags: ['AI', 'SaaS', 'Dark', '3D'],
    prompt: `Build a premium dark AI SaaS landing page using Next.js, TypeScript, Tailwind CSS, and Framer Motion.

BRAND: NeuralCore AI — AI-powered analytics platform for enterprise teams
AUDIENCE: CTOs, data engineers, and product leaders at Series A+ companies
GOAL: Book demos and collect leads

VISUAL DIRECTION:
- Deep navy/black base (#050510) with electric violet accents (#7C3AED)
- Glassmorphism cards with subtle purple glow borders
- Condensed display typography (Space Grotesk bold for headlines, Inter for body)
- Soft particle field background using Three.js

HERO:
- Center 3D Hero: floating neural network sphere (Spline or Three.js) behind headline
- Headline: "Intelligence That Moves at the Speed of Your Business"
- Subline: "Real-time AI analytics that your entire team can actually use"
- Two CTAs: "Book a Demo" (primary) + "See It Live" (ghost)
- Framer Motion entrance: staggered fade-up, 900-1400ms, cubic-bezier(0.22, 1, 0.36, 1)

SECTIONS:
1. Hero (3D neural sphere)
2. Marquee logo strip (trusted by companies)
3. Bento grid features (6 cards, animated on scroll)
4. Stats row: "10M+ events/sec", "99.99% uptime", "< 50ms latency"
5. Product demo screenshot (scroll-reveal, parallax depth)
6. Testimonials (3 cards, stagger entrance)
7. Pricing (3 tiers with annual toggle)
8. Final CTA section (dark glass card, email capture)
9. Footer

MOTION PLAN:
- Scroll-triggered section reveals with Framer Motion InView
- Bento cards tilt on hover (react-tilt or CSS perspective)
- Stats count-up animation on reveal
- Pricing card hover: scale(1.02) + glow border
- Cursor glow effect on hero

MOBILE:
- Static fallback for 3D sphere (replace with WebP poster)
- Stack bento cards vertically
- Respect prefers-reduced-motion

PERFORMANCE:
- One 3D scene max above fold
- Lazy-load all below-fold sections
- Use next/image for all images
- WebM video for any loops

21ST.DEV COMPONENTS:
- Animated bento grid with motion variants
- Glassmorphism stat cards
- Marquee logo strip with pause-on-hover
- Gradient CTA button with shimmer effect`,
  },
  {
    id: 'lib-2',
    title: 'Luxury Fashion Brand Site',
    outputType: 'Master Website Prompt',
    visualStyle: 'Luxury Minimal',
    tags: ['Fashion', 'Luxury', 'Editorial'],
    prompt: `Build a luxury fashion brand website using Next.js, TypeScript, Tailwind CSS, and Framer Motion.

BRAND: MAISON VAEL — High-fashion womenswear, Paris-inspired minimalism
AUDIENCE: Affluent women 28-45, fashion-conscious, design-literate
GOAL: Drive product sales and build brand authority

VISUAL DIRECTION:
- Warm black base (#0C0C0A) with aged gold accents (#D4AF6A)
- Cormorant Garamond serif for headlines, Futura/Outfit for body
- Extreme white space, slow deliberate animations
- Full-bleed editorial photography

HERO:
- Full-viewport editorial image with slow Ken Burns effect
- Headline: "MAISON VAEL" in large serif, letter-spaced
- Sub: "Autumn/Winter 2026 Collection"
- CTA: "Explore Collection"
- Entrance: opacity fade 900ms, no movement (pure luxury feel)

SECTIONS:
1. Full-viewport editorial hero
2. Featured collection grid (3 products, hover reveal pricing)
3. Brand philosophy (split layout: text left, film still right)
4. New arrivals marquee strip
5. Press/editorial quotes
6. Lookbook gallery (masonry, lightbox on click)
7. About section (founder story)
8. Email signup (minimal, single field)
9. Footer

MOTION PLAN:
- Slow clip-path reveals on scroll (800-1200ms)
- Image parallax on scroll
- Product card: image zoom on hover
- Horizontal scroll lookbook section
- Page transitions: full-screen wipe

TYPOGRAPHY:
- Display: Cormorant Garamond 5xl-7xl, italic headers
- Body: 14-15px, generous line-height (1.8)
- Spacing: extreme (py-32 between sections)`,
  },
  {
    id: 'lib-3',
    title: 'Local Service Business Premium',
    outputType: 'Developer Build Prompt',
    visualStyle: 'Local Business Premium',
    tags: ['Local', 'Service', 'Booking', 'Conversion'],
    prompt: `Build a premium local service business website using Next.js, TypeScript, Tailwind CSS, and Framer Motion.

BRAND: Apex Restoration — Premium water damage and restoration services, Dallas TX
AUDIENCE: Homeowners and property managers dealing with emergencies
GOAL: Drive immediate calls and booking form submissions

VISUAL DIRECTION:
- Warm dark base (#0F0E0C) with orange accents (#F97316)
- Bold sans-serif (Outfit or Plus Jakarta Sans)
- Trust signals front and center: certifications, reviews, years in business
- Clean, readable layout — people are stressed when they find this site

HERO:
- Split layout: left side copy + CTA, right side before/after slider
- Headline: "Dallas's Most Trusted Restoration Team"
- Subline: "24/7 emergency response. On-site in 60 minutes or less."
- CTAs: "Call Now: (214) 555-0100" + "Get Free Estimate"
- Trust badges row: IICRC Certified, BBB A+, 4.9★ Google, 15 Years

SECTIONS:
1. Hero (split with before/after)
2. Emergency services strip (flood, fire, mold, storm — 4 cards)
3. How it works (3 steps: Call → Assess → Restore)
4. Stats: "2,400+ Homes Restored", "60 Min Response", "100% Satisfaction"
5. Google reviews (5 testimonials with stars)
6. Service area map section
7. Certifications and trust logos
8. Contact form (name, phone, service type, message)
9. Sticky mobile CTA bar (Call Now button always visible)
10. Footer

CONVERSION FOCUS:
- Phone number clickable everywhere
- Booking form above fold on mobile
- Sticky "Call Now" bar on mobile
- Green checkmarks on all trust claims
- Real photos of team (no stock)`,
  },
];
