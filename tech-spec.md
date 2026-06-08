# DeepThinking Labs - Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.0.0 | UI framework |
| `react-dom` | ^19.0.0 | DOM renderer |
| `vite` | ^6.0.0 | Build tool |
| `@vitejs/plugin-react` | ^4.0.0 | Vite React plugin |
| `typescript` | ^5.7.0 | Type safety |
| `tailwindcss` | ^4.0.0 | Utility CSS |
| `@tailwindcss/vite` | ^4.0.0 | Tailwind Vite integration |
| `gsap` | ^3.12.0 | Core animation engine, ScrollTrigger, timelines |
| `lenis` | ^1.1.0 | Smooth scroll with inertia |
| `lucide-react` | ^0.460.0 | Icon library (rocket, brain, code-2, orbit, cpu, flask-conical, globe, infinity) |

**Fonts (Google Fonts via `<link>`):**
- Space Grotesk (400-700)
- Inter (400-600)

---

## Component Inventory

### Layout

| Component | Source | Reuse |
|-----------|--------|-------|
| `Navigation` | Custom | Global fixed nav, scroll-aware glassmorphism transition |
| `Footer` | Custom | Global footer |
| `LoadingScreen` | Custom | Mount-only preloader with progress simulation |
| `SmoothScrollProvider` | Custom (wraps Lenis) | Global context provider |

### Sections

| Component | Source | Notes |
|-----------|--------|-------|
| `HeroSection` | Custom | Fullscreen video bg, text content, stats panel |
| `WhatWeBuildSection` | Custom | 4-column grid of tilt cards |
| `HorizonSection` | Custom | Sticky text + scrolling images with canvas reveal |
| `QuoteSection` | Custom | Large centered quote with orbital ring |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| `TiltCard` | Custom | WhatWeBuildSection (×4) |
| `GlassCard` | Custom | StatsPanel, CTAs, general glassmorphism containers |
| `CinematicTextReveal` | Custom | Hero headline word "deeper" (SVG stroke draw) |
| `ScrollRevealImage` | Custom | HorizonSection (×4, canvas-based mask reveal) |
| `OrbitalRing` | Custom | QuoteSection (CSS-animated decorative ring) |
| `StatsPanel` | Custom | HeroSection right-side metrics panel |

### Hooks

| Hook | Purpose |
|------|---------|
| `useLenis` | Access Lenis instance for scroll control |
| `useScrollTrigger` | Initialize/cleanup GSAP ScrollTrigger instances |

---

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| **Loading screen** | GSAP | Timeline: logo fade-in → text reveal → progress bar fill → exit fade. Orchestrated with `gsap.timeline()` | Medium |
| **Hero video subtle zoom** | GSAP | `gsap.to(video, { scale: 1.05, duration: 20, ease: "none" })` continuous tween | Low |
| **Cinematic Text Reveal (stroke draw)** | GSAP | Inline SVG `<text>` with `stroke-dasharray`/`stroke-dashoffset` animated via `gsap.to()` over 2.5s. SVG text must match computed font metrics of HTML text exactly | High |
| **Hero content stagger reveal** | GSAP + ScrollTrigger | Timeline: label → headline → subheadline → CTAs → stats panel, staggered with `y: 30, opacity: 0` entrance. Fires on load after preloader | Medium |
| **Stats count-up** | GSAP | `gsap.to()` on proxy object, updating React state in `onUpdate` callback. Triggered after hero reveal | Medium |
| **Glassmorphic nav transition** | GSAP + ScrollTrigger | ScrollTrigger toggles class at 100px scroll. CSS handles backdrop-filter blur transition | Low |
| **3D Tilt Card hover** | CSS + JS | `onMouseMove` calculates cursor position relative to card center, applies `transform: perspective(600px) rotateX/Y` capped at ±5deg. Smooth spring-back on leave via CSS transition | Medium |
| **Scroll Image Wipe Reveal** | GSAP + ScrollTrigger + Canvas | Custom canvas render loop. GSAP timeline scrubbed to ScrollTrigger controls `progress` object (0→1) and `clipLine` coordinates. Canvas `clip()` with diagonal path reveals image. Blue accent line precedes wipe | High |
| **Sticky text cross-fade** | GSAP + ScrollTrigger | ScrollTrigger with `pin: true` on left column. Scrubbed timeline cross-fades text blocks as right-column images enter viewport | Medium |
| **Quote orbital ring** | CSS | `@keyframes rotate` 360deg over 30s, applied to SVG ring with `transform-origin: center` | Low |
| **Quote character reveal** | GSAP + ScrollTrigger | Split text into chars, stagger `opacity: 0→1` + `y: 20→0` on scroll into view | Medium |
| **Smooth scroll** | Lenis | Global Lenis instance with `lerp: 0.1`, synced to GSAP ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)` | Low |
| **Floating particles** | CSS | Subtle `translateY` animation on pseudo-elements or small divs, low opacity | Low |
| **Button magnetic hover** | JS + CSS | `onMouseMove` shifts button toward cursor by small offset (max 8px), spring back on leave | Low |
| **Card hover glow lift** | CSS | `transition: transform 0.3s, box-shadow 0.3s`. On hover: `translateY(-4px)` + intensified glow shadow | Low |

---

## State & Logic Plan

### Loading Screen → Hero Orchestration

The loading screen and hero entrance must be sequenced:

1. **Mount**: LoadingScreen renders, blocks hero content (opacity: 0)
2. **Load sequence** (GSAP timeline, ~3s):
   - Logo fades in with glow (0.5s)
   - "Initializing Future Systems" text reveals (0.3s)
   - Progress bar animates 0% → 100% (2s)
   - Screen fades out, unmounts (0.3s)
3. **Hero trigger**: Callback fires on loading complete → Hero GSAP timeline plays entrance stagger

**Implementation**: `LoadingScreen` accepts `onComplete` prop. Parent `App` component manages `isLoaded` state. When true, `HeroSection` triggers its entrance animation via `useEffect` + `useRef`.

### Lenis ↔ GSAP ScrollTrigger Sync

Lenis must feed scroll position into GSAP's ScrollTrigger system:

```
Lenis "scroll" event → ScrollTrigger.update()
```

This is configured once in `SmoothScrollProvider` at app root. All ScrollTrigger instances across sections automatically receive scrubbed scroll data.

### Horizon Section: Scroll-Driven State

The sticky text cross-fade requires tracking which image is currently "active" based on scroll progress:

- Single ScrollTrigger timeline with 4 discrete phases (one per image)
- Each phase tweens a `phaseIndex` proxy value (0→3)
- `onUpdate` callback maps `phaseIndex` to active text block, triggering React state update for text visibility
- Right-column canvas renders are independent (each has its own ScrollTrigger scrub)

### Canvas Reveal Performance

Each `ScrollRevealImage` manages its own:
- `<canvas>` element with `width`/`height` matching container
- `Image` object preloaded on mount
- `requestAnimationFrame` loop (only runs when element is in viewport range, controlled by ScrollTrigger `onEnter`/`onLeave`)
- Canvas context saved/restored around clip operations to prevent state leaks

**Cleanup**: Cancel `requestAnimationFrame` and kill GSAP timeline on unmount.

---

## Other Key Decisions

### Canvas vs CSS for Image Reveal

The diagonal wipe reveal with a leading accent line requires precise per-frame control over the clip path boundary. CSS `clip-path` cannot animate the leading edge color independently. **Canvas is required** for this effect.

On mobile (detected via `matchMedia` or viewport width), fallback to CSS `clip-path: polygon()` animation to preserve battery life.

### SVG Text Stroke: Dynamic Sizing

The SVG text stroke draw effect must match the rendered HTML text pixel-perfectly. Since the text may reflow on resize:

- Measure the HTML text element with `getBoundingClientRect()` after fonts load
- Set SVG `viewBox` and `<text>` attributes to match
- Re-measure on `window.resize` (debounced)
- If measurement is complex, fallback to overlaying the SVG absolutely positioned and using `currentColor` + inherited font styles

### Video Handling

- Video: `autoPlay`, `muted`, `loop`, `playsInline`
- `poster` attribute with a static fallback image for mobile/blocked autoplay
- Video sits at `z-index: 0` with `object-fit: cover`
- Two overlay divs (vignette + atmospheric fade) at `z-index: 1`
- All content at `z-index: 2+`

### Font Loading Strategy

Use `<link rel="preconnect">` to Google Fonts in `index.html`. Apply `font-display: swap` to prevent FOIT. Trigger GSAP text-measuring animations inside a `document.fonts.ready` promise to ensure correct metrics.
