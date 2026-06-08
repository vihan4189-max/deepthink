@tailwind base;
@tailwind components;
@tailwind utilities;

/* ─── Geist Font Face ─── */
@font-face {
  font-family: 'Geist';
  src: url('/node_modules/@fontsource-variable/geist/files/GeistVariable.woff2') format('woff2');
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}

@layer base {
  :root {
    /* ─── Design Tokens ─── */
    --bg: #0a0a0a;
    --fg: #f5f5f5;
    --muted: #8a8a8a;
    --accent: #7c5cff;
    --accent-2: #00e5ff;
    --accent-glow: rgba(124, 92, 255, 0.25);
    --border: rgba(255, 255, 255, 0.08);
    --border-hover: rgba(255, 255, 255, 0.15);
    --surface: rgba(255, 255, 255, 0.03);
    --surface-hover: rgba(255, 255, 255, 0.06);

    /* ─── shadcn vars ─── */
    --background: 0 0% 4%;
    --foreground: 0 0% 96%;
    --card: 0 0% 4%;
    --card-foreground: 0 0% 96%;
    --popover: 0 0% 4%;
    --popover-foreground: 0 0% 96%;
    --primary: 0 0% 96%;
    --primary-foreground: 0 0% 4%;
    --secondary: 0 0% 8%;
    --secondary-foreground: 0 0% 96%;
    --muted-shadcn: 0 0% 8%;
    --muted-foreground: 0 0% 54%;
    --accent-shadcn: 252 100% 67%;
    --accent-foreground: 0 0% 4%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 98%;
    --ring: 252 100% 67%;
    --radius: 0.625rem;

    /* ─── Fluid Type Scale ─── */
    --text-display-2xl: clamp(3.5rem, 8vw, 6rem);
    --text-display-xl: clamp(2.75rem, 6vw, 4.5rem);
    --text-h1: clamp(2.25rem, 4vw, 3.5rem);
    --text-h2: clamp(1.75rem, 3vw, 2.5rem);
    --text-h3: clamp(1.25rem, 2vw, 1.75rem);
    --text-body: clamp(0.875rem, 1vw, 1rem);
    --text-caption: clamp(0.6875rem, 0.8vw, 0.8125rem);
  }

  html {
    scroll-behavior: auto;
    background-color: var(--bg);
  }

  body {
    background-color: var(--bg);
    color: var(--fg);
    font-family: 'Geist', system-ui, -apple-system, sans-serif;
    font-size: var(--text-body);
    line-height: 1.625;
    letter-spacing: -0.01em;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Lenis */
  html.lenis, html.lenis body { height: auto; }
  .lenis.lenis-smooth { scroll-behavior: auto !important; }
  .lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }
  .lenis.lenis-stopped { overflow: hidden; }

  /* Selection */
  ::selection {
    background-color: rgba(124, 92, 255, 0.3);
    color: #fff;
  }
}

@layer base {
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Geist', system-ui, sans-serif;
    letter-spacing: -0.04em;
    line-height: 1.1;
    font-weight: 600;
    color: var(--fg);
  }
}

@layer utilities {
  .font-display {
    font-family: 'Geist', system-ui, sans-serif;
    letter-spacing: -0.04em;
  }

  .font-mono {
    font-family: 'JetBrains Mono', ui-monospace, monospace;
  }

  /* Fluid type utilities */
  .text-display-2xl { font-size: var(--text-display-2xl); line-height: 0.92; }
  .text-display-xl { font-size: var(--text-display-xl); line-height: 1.0; }
  .text-h1 { font-size: var(--text-h1); line-height: 1.05; }
  .text-h2 { font-size: var(--text-h2); line-height: 1.1; }
  .text-h3 { font-size: var(--text-h3); line-height: 1.2; }
  .text-caption { font-size: var(--text-caption); line-height: 1.54; letter-spacing: 0.08em; text-transform: uppercase; }

  .text-gradient {
    background: linear-gradient(135deg, #7c5cff 0%, #00e5ff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .text-gradient-subtle {
    background: linear-gradient(135deg, #a78bfa 0%, #7dd3fc 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .glass-panel {
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(24px) saturate(140%);
    -webkit-backdrop-filter: blur(24px) saturate(140%);
    border: 1px solid var(--border);
  }

  .glow-border {
    border: 1px solid var(--border);
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
  }
  .glow-border:hover {
    border-color: var(--border-hover);
    box-shadow: 0 20px 40px rgba(124, 92, 255, 0.12);
  }

  .text-glow {
    text-shadow: 0 0 40px rgba(124, 92, 255, 0.4), 0 0 80px rgba(0, 229, 255, 0.15);
  }

  /* Magnetic button base */
  .magnetic-btn {
    transition: transform 0.15s ease-out;
    will-change: transform;
  }

  /* Marquee */
  .marquee-track {
    display: flex;
    width: max-content;
    animation: marquee-scroll 30s linear infinite;
  }
  .marquee-track:hover {
    animation-play-state: paused;
  }
}

/* ─── Keyframes ─── */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes orbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes grain {
  0%, 100% { transform: translate(0, 0); }
  10% { transform: translate(-5%, -10%); }
  30% { transform: translate(3%, -15%); }
  50% { transform: translate(12%, 9%); }
  70% { transform: translate(9%, 4%); }
  90% { transform: translate(-1%, 7%); }
}

/* ─── Reduced Motion ─── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .marquee-track {
    animation: none !important;
  }
}

/* ─── Focus Visible ─── */
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* ─── Scrollbar ─── */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.25); }
