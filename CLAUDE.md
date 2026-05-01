# CLAUDE.md - Taste Skill Framework for Premium Interior Design Website

## Project Vision
Build a **high-end, commercial-grade, complex interior design website** with premium frontend quality. This project follows the **taste-skill** methodology - "The Anti-Slop Frontend Framework" - to ensure sophisticated, non-generic UIs.

## Core Design Principles

### The Three Dials (taste-skill configuration)
All design decisions should be guided by these three parameters:

| Dial | Description | Target Value |
|------|-------------|--------------|
| **DESIGN_VARIANCE** | Layout experimentation level | 7-8 (high-end commercial) |
| **MOTION_INTENSITY** | Animation depth and sophistication | 6-7 (refined, not excessive) |
| **VISUAL_DENSITY** | Information per viewport | 5-6 (breathing room, editorial feel) |

### Design Philosophy
- **No boilerplate-looking UIs** - Every component must feel bespoke and premium
- **Stronger layout, typography, motion, and spacing** - These are the four pillars
- **Image-first pipeline** - Generate visual references, then analyze, then code
- **Editorial product feel** - Interior design deserves gallery-like presentation

## Workflow Patterns

### 1. Image-First Design Pipeline
```
Generate visual references → Analyze aesthetics → Implement in code
```
- Use image generation for landing page comps, mobile screens, and brand identity
- Analyze generated images for layout, color, typography patterns
- Translate visual decisions into implementation

### 2. Component Development Flow
1. Define the component's purpose and user interaction
2. Reference premium interior design / architecture websites for inspiration
3. Sketch layout with strong typographic hierarchy
4. Implement with motion considerations (Framer Motion / GSAP)
5. Refine spacing using consistent scale (4px or 8px base)

## Technical Standards

### Stack Recommendations
- **Framework**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS with custom design tokens
- **Motion**: Framer Motion for sophisticated animations
- **3D/Immersive**: Three.js or Spline for interior visualizations
- **CMS**: Sanity or Contentful for project portfolios
- **Image Optimization**: Next/Image with blur-up placeholders

### Typography Guidelines
- Use **display fonts** for headings (serif or distinctive sans)
- Pair with **neutral body fonts** for readability
- Maintain **strict hierarchy**: H1 > H2 > H3 > Body > Caption
- Generous line-heights (1.5-1.7 for body, 1.1-1.3 for headings)

### Spacing System
- Base unit: **8px** (or 4px for fine-tuning)
- Scale: 8, 16, 24, 32, 48, 64, 96, 128, 192, 256
- Section padding: minimum 96px vertical on desktop
- Component gaps: think in multiples of 8

### Motion Principles
- **Easing**: Use custom cubic-bezier for "expensive" feel (e.g., [0.16, 1, 0.3, 1])
- **Stagger**: Children elements should stagger in by 50-100ms
- **Duration**: 400-700ms for major transitions
- **Scroll-triggered**: Parallax, fade-ins, scale reveals for portfolio sections

## Component Patterns for Interior Design Sites

### Must-Have Sections
1. **Hero** - Full-viewport imagery, minimal text, strong typography
2. **Project Gallery** - Masonry or asymmetric grid, hover states, filtering
3. **Process/Philosophy** - Editorial layout, quote callouts
4. **Team/About** - Portrait-focused, personality-driven
5. **Contact** - Clean form, office locations, social links

### Premium Touches
- **Cursor effects** - Subtle blend-mode or scale on hoverable elements
- **Image preloading** - No lazy-load jank on hero images
- **Smooth scroll** - Consider Lenis or Locomotive Scroll
- **Page transitions** - Cross-fade or slide with motion blur
- **Micro-interactions** - Button states, link underlines, icon animations

## Code Quality Standards

### File Structure
```
src/
├── app/              # Next.js App Router pages
├── components/
│   ├── ui/          # Generic UI components (Button, Input)
│   ├── sections/    # Page sections (Hero, Gallery, Contact)
│   └── effects/     # Motion/visual effects (Parallax, Cursor)
├── lib/             # Utilities, animations configs
├── styles/          # Global styles, design tokens
└── content/         # CMS schemas, content collections
```

### Component Template
```tsx
// Every component should follow this pattern:
// 1. Clear purpose documented in component name
// 2. Props interface with sensible defaults
// 3. Motion variants defined outside component
// 4. Semantic HTML structure
// 5. Tailwind classes for styling (no inline styles)
```

### No Placeholder Comments
- Write complete, production-ready code
- No `// TODO: implement this` or `// ... rest of code`
- If a feature is out of scope, don't stub it - omit it cleanly

## Brand Identity Guidelines

### Color Palette Direction
- **Primary**: Neutrals (warm whites, soft grays, deep charcoals)
- **Accent**: One sophisticated tone (terracotta, sage, navy)
- **Avoid**: Pure black (#000), pure white (#FFF), saturated primaries

### Imagery Style
- High-key, airy photography for project showcases
- Consistent color grading across all images
- Mix of wide shots and detail close-ups
- Consider duotone or monochrome treatments for overlays

## Decision Framework

When making design decisions, ask:
1. **Does this feel premium?** - Would a luxury brand use this?
2. **Is the typography intentional?** - Does hierarchy guide the eye?
3. **Is motion purposeful?** - Does animation enhance or distract?
4. **Is spacing generous?** - Does the layout breathe?
5. **Would this stand out?** - Or is it generic "AI slop"?

## Commands / Skills to Invoke

For specific tasks, reference these taste-skill modules:
- **taste-skill** - General premium UI development
- **soft-skill** - Polished, calm, expensive UI patterns
- **minimalist-skill** - Editorial, gallery-like layouts
- **output-skill** - Full implementation, no placeholders
- **redesign-skill** - Audit and improve existing components

## References

- Primary skill repository: https://github.com/Leonxlnx/taste-skill
- Installation: `npx skills add https://github.com/Leonxlnx/taste-skill`
- License: MIT

---

**Remember**: This is a **commercial, heavy, complex** website for interior design. Every pixel should communicate quality, sophistication, and attention to detail. When in doubt, choose the more refined option.
