import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function QuoteSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const citeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Word-by-word reveal
    const words = quoteRef.current?.querySelectorAll('.quote-word');
    if (words) {
      gsap.fromTo(words,
        { opacity: 0, y: 25 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.06,
          ease: 'expo.out',
          scrollTrigger: { trigger: quoteRef.current, start: 'top 70%' },
        }
      );
    }

    // Cite fade
    gsap.fromTo(citeRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, delay: 0.8, ease: 'power2.out', scrollTrigger: { trigger: quoteRef.current, start: 'top 70%' } }
    );

    // Orbital ring
    gsap.fromTo(ringRef.current,
      { opacity: 0, scale: 0.85 },
      { opacity: 1, scale: 1, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' } }
    );

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  const quoteWords = "The best way to predict the future is to invent it.".split(' ');

  return (
    <section ref={sectionRef} className="relative py-36 bg-dtl-bg overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

      {/* Orbital ring */}
      <div ref={ringRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0">
        <div className="relative w-[450px] h-[450px] lg:w-[650px] lg:h-[650px]">
          <div className="absolute inset-0 rounded-full border border-white/[0.03] animate-orbit" style={{ animationDuration: '40s' }} />
          <div className="absolute inset-10 rounded-full border border-accent/[0.06] animate-orbit" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
          <div className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_#7c5cff]" />
          <div className="absolute bottom-10 right-10 h-1 w-1 rounded-full bg-accent-cyan shadow-[0_0_8px_#00e5ff]" />
        </div>
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-5xl px-6 lg:px-8 text-center" style={{ zIndex: 2 }}>
        <div className="mb-8 text-5xl text-accent/20 font-serif select-none">&ldquo;</div>

        <blockquote ref={quoteRef} className="mb-8">
          <p className="font-display text-h1 font-semibold text-dtl-fg tracking-tight">
            {quoteWords.map((word, i) => (
              <span key={i} className="quote-word inline-block mr-[0.3em] opacity-0">{word}</span>
            ))}
          </p>
        </blockquote>

        <cite ref={citeRef} className="not-italic opacity-0">
          <span className="font-mono text-caption text-dtl-muted">&mdash; Alan Kay</span>
        </cite>
      </div>
    </section>
  );
}
