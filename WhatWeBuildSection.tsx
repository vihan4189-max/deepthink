import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const phases = [
  { number: '01', title: 'Research', description: 'Transform curiosity into discovery.', image: '/images/research-1.jpg' },
  { number: '02', title: 'Intelligence', description: 'Build systems that reason.', image: '/images/research-2.jpg' },
  { number: '03', title: 'Engineering', description: 'Ship ideas faster.', image: '/images/research-3.jpg' },
  { number: '04', title: 'Innovation', description: "Create tomorrow's technology today.", image: '/images/research-4.jpg' },
];

export default function HorizonSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Header
    gsap.fromTo(headerRef.current?.children || [],
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'expo.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%' },
      }
    );

    // Image clip-path reveals
    imgRefs.current.forEach((el) => {
      if (!el) return;
      gsap.fromTo(el,
        { clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)' },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 1.2, ease: 'power3.inOut',
          scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 25%', scrub: 1 },
        }
      );
    });

    // Active index tracking
    phases.forEach((_, i) => {
      ScrollTrigger.create({
        trigger: imgRefs.current[i],
        start: 'top 60%', end: 'bottom 40%',
        onEnter: () => setActiveIdx(i),
        onEnterBack: () => setActiveIdx(i),
      });
    });

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <section ref={sectionRef} id="research" className="relative py-32 bg-dtl-bg">
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="mb-24 text-center">
          <h2 className="mb-5 font-display text-h2 font-semibold text-dtl-fg tracking-tight">
            The Future Is Built
            <br />
            Through Deep Thinking
          </h2>
          <p className="mx-auto max-w-xl text-body text-dtl-muted leading-relaxed">
            We create tools, platforms, and intelligent systems that bridge research and execution.
          </p>
        </div>

        {/* Two column */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - sticky text */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="relative min-h-[180px]">
              {phases.map((phase, i) => (
                <div
                  key={phase.number}
                  className={`transition-all duration-700 ${
                    activeIdx === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none absolute inset-0'
                  }`}
                >
                  <span className="mb-3 block font-display text-7xl font-bold text-white/[0.04] tracking-tighter">{phase.number}</span>
                  <h3 className="mb-3 font-display text-h3 font-semibold text-dtl-fg tracking-tight">{phase.title}</h3>
                  <p className="text-body leading-relaxed text-dtl-muted">{phase.description}</p>
                </div>
              ))}
            </div>

            {/* Progress */}
            <div className="mt-10 flex gap-2">
              {phases.map((_, i) => (
                <div key={i} className={`h-[2px] rounded-full transition-all duration-500 ${activeIdx === i ? 'w-8 bg-accent' : 'w-4 bg-white/10'}`} />
              ))}
            </div>
          </div>

          {/* Right - images */}
          <div className="space-y-24">
            {phases.map((phase, i) => (
              <div
                key={phase.number}
                ref={el => { imgRefs.current[i] = el; }}
                className="relative overflow-hidden rounded-xl"
                style={{ clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)' }}
              >
                {/* Accent line */}
                <div className="absolute inset-y-0 left-0 w-[2px] bg-accent z-10" style={{ boxShadow: '0 0 20px #7c5cff, 0 0 40px rgba(124,92,255,0.4)' }} />
                <img src={phase.image} alt={phase.title} className="w-full aspect-[3/2] object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-dtl-bg/50 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
