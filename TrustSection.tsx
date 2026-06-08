import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Star field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    interface Star { x: number; y: number; s: number; sp: number; o: number }
    let stars: Star[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * Math.min(window.devicePixelRatio, 2);
      canvas.height = canvas.offsetHeight * Math.min(window.devicePixelRatio, 2);
    };

    const init = () => {
      stars = Array.from({ length: 100 }, () => ({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        s: Math.random() * 1.2 + 0.3,
        sp: Math.random() * 0.2 + 0.05,
        o: Math.random() * 0.4 + 0.1,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.s, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.o})`;
        ctx.fill();
        star.y -= star.sp;
        if (star.y < 0) { star.y = canvas.offsetHeight; star.x = Math.random() * canvas.offsetWidth; }
      });
      animId = requestAnimationFrame(draw);
    };

    resize(); init(); draw();
    window.addEventListener('resize', () => { resize(); init(); });

    return () => { cancelAnimationFrame(animId); };
  }, []);

  // Content reveal
  useEffect(() => {
    gsap.fromTo(contentRef.current?.children || [],
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: contentRef.current, start: 'top 70%' } }
    );
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <section ref={sectionRef} id="tools" className="relative py-40 bg-dtl-bg overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.5 }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(124,92,255,0.06) 0%, transparent 60%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

      <div ref={contentRef} className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center" style={{ zIndex: 2 }}>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/[0.03] px-4 py-2">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-caption text-accent">Join the future</span>
        </div>

        <h2 className="mb-6 font-display text-h1 font-semibold text-dtl-fg tracking-tighter">
          Ready To Build
          <br />
          <span className="text-gradient">The Future?</span>
        </h2>

        <p className="mx-auto mb-10 max-w-lg text-body leading-relaxed text-dtl-muted">
          Join builders, researchers, and innovators creating the next generation of intelligent systems.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            href="#tools"
            className="group inline-flex items-center gap-2 rounded-full bg-dtl-fg px-8 py-4 text-sm font-semibold text-dtl-bg transition-all duration-300 hover:bg-accent hover:text-white hover:shadow-glow"
          >
            Get started with tools
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </MagneticButton>
          <MagneticButton
            href="#research"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-sm px-8 py-4 text-sm font-medium text-dtl-fg transition-all duration-300 hover:border-accent/30 hover:bg-accent/5"
          >
            Explore Research
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
