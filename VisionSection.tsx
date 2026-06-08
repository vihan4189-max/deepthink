import { useEffect, useRef, Suspense, lazy } from 'react';
import gsap from 'gsap';
import { ArrowRight, Play } from 'lucide-react';
import StatsPanel from '../components/StatsPanel';
import MagneticButton from '../components/MagneticButton';

const WireframeIcosahedron = lazy(() => import('../components/WireframeIcosahedron'));

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    // Video slow zoom
    gsap.to(videoRef.current, { scale: 1.06, duration: 25, ease: 'none' });

    // Char-by-char label reveal
    const labelChars = labelRef.current?.querySelectorAll('.char');
    if (labelChars) {
      tl.fromTo(labelChars,
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, stagger: 0.015, duration: 0.8, ease: 'expo.out' },
        0
      );
    }

    // Headline reveal
    tl.fromTo(headlineRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' },
      0.2
    );

    // Subline
    tl.fromTo(sublineRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' },
      0.5
    );

    // CTAs
    tl.fromTo(ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out' },
      0.7
    );

    // Scroll indicator
    tl.fromTo(scrollIndRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: 'power2.out' },
      1.0
    );

    return () => { tl.kill(); };
  }, []);

  const handleCta = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const labelText = 'DEEP THINKING. BUILDING THE FUTURE.';

  return (
    <section ref={sectionRef} className="relative min-h-[100dvh] w-full overflow-hidden flex items-center">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0" style={{ zIndex: 0 }}>
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 20% 40%, rgba(124,92,255,0.12) 0%, transparent 60%),
              radial-gradient(ellipse 60% 50% at 80% 60%, rgba(0,229,255,0.06) 0%, transparent 50%),
              radial-gradient(ellipse 100% 80% at 50% 100%, rgba(124,92,255,0.04) 0%, transparent 50%)
            `,
          }}
        />
        {/* Grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: '128px 128px',
          }}
        />
      </div>

      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay muted loop playsInline
        className="absolute inset-0 h-full w-full object-cover"
        style={{ zIndex: 1, mixBlendMode: 'lighten', opacity: 0.35 }}
      >
        <source src="/videos/hero-space-launch.mp4" type="video/mp4" />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0" style={{ zIndex: 2, background: 'radial-gradient(circle at 30% 50%, transparent 0%, #0a0a0a 80%)' }} />
      <div className="absolute inset-0" style={{ zIndex: 2, background: 'linear-gradient(to bottom, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.2) 40%, rgba(10,10,10,0.95) 100%)' }} />

      {/* Perspective grid plane */}
      <div className="absolute bottom-0 left-0 right-0 h-[40vh] pointer-events-none" style={{ zIndex: 2 }}>
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(124,92,255,0.5) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(124,92,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            transform: 'perspective(500px) rotateX(60deg) translateY(100px)',
            transformOrigin: 'bottom center',
          }}
        />
      </div>

      {/* 3D Wireframe Icosahedron */}
      <div className="absolute top-1/4 right-[15%] w-[300px] h-[300px] hidden xl:block pointer-events-none" style={{ zIndex: 2 }}>
        <Suspense fallback={null}>
          <WireframeIcosahedron />
        </Suspense>
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full" style={{ zIndex: 3 }}>
        <div className="grid lg:grid-cols-2 gap-12 items-center pt-24">
          {/* Left */}
          <div className="max-w-2xl">
            {/* Label with char reveal */}
            <p ref={labelRef} className="mb-8 font-mono text-caption text-dtl-muted overflow-hidden">
              {labelText.split('').map((char, i) => (
                <span key={i} className="char inline-block" style={{ transform: 'translateY(100%)' }}>
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </p>

            {/* Headline */}
            <h1 ref={headlineRef} className="mb-8 font-display text-display-xl font-semibold text-dtl-fg opacity-0 tracking-tighter">
              We build tools that{' '}
              <span className="text-gradient">think deeper.</span>
            </h1>

            {/* Subheadline */}
            <p ref={sublineRef} className="mb-10 max-w-lg text-body leading-relaxed text-dtl-muted opacity-0">
              DeepThinking Labs creates intelligent systems, research platforms, and vibe coding tools for the next generation of builders.
            </p>

            {/* CTAs with magnetic effect */}
            <div ref={ctaRef} className="flex flex-wrap gap-4 opacity-0">
              <MagneticButton
                href="#tools"
                onClick={(e) => handleCta(e as unknown as React.MouseEvent, '#tools')}
                className="group inline-flex items-center gap-2 rounded-full bg-dtl-fg px-7 py-3.5 text-sm font-semibold text-dtl-bg transition-all duration-300 hover:bg-accent hover:text-white hover:shadow-glow"
              >
                Explore Our Tools
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </MagneticButton>
              <MagneticButton
                href="#research"
                onClick={(e) => handleCta(e as unknown as React.MouseEvent, '#research')}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-sm px-7 py-3.5 text-sm font-medium text-dtl-fg transition-all duration-300 hover:border-accent/40 hover:bg-accent/5"
              >
                <Play className="h-4 w-4" />
                See Our Research
              </MagneticButton>
            </div>
          </div>

          {/* Right - Stats */}
          <div className="hidden lg:flex justify-end">
            <StatsPanel />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollIndRef} className="absolute left-8 bottom-12 hidden lg:flex flex-col items-center gap-3 opacity-0" style={{ zIndex: 3 }}>
        <div className="h-16 w-px bg-gradient-to-b from-transparent via-white/30 to-white/50" />
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-dtl-muted" style={{ writingMode: 'vertical-lr' }}>Scroll</span>
      </div>
    </section>
  );
}
