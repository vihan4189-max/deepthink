import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const items = [
  { period: 'Today', title: 'Building advanced coding systems.' },
  { period: 'Tomorrow', title: 'Intelligent research environments.' },
  { period: 'Future', title: 'Autonomous discovery platforms.' },
  { period: 'Beyond', title: 'Human-AI collaborative intelligence.' },
];

export default function VisionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.fromTo(headerRef.current?.children || [],
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: headerRef.current, start: 'top 85%' } }
    );

    if (lineRef.current) {
      gsap.fromTo(lineRef.current, { scaleY: 0 }, { scaleY: 1, duration: 2.5, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 50%', end: 'bottom 40%', scrub: 1 } });
    }

    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(el, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, delay: i * 0.15, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
    });

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative py-32 bg-dtl-bg">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div ref={headerRef} className="mb-20 text-center">
          <p className="mb-4 font-mono text-caption text-accent">Our Vision</p>
          <h2 className="font-display text-h2 font-semibold text-dtl-fg tracking-tight">Where We Are Headed</h2>
        </div>

        <div className="relative mx-auto max-w-3xl">
          {/* Line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px lg:-translate-x-1/2">
            <div ref={lineRef} className="h-full w-full origin-top" style={{ background: 'linear-gradient(to bottom, #7c5cff, #00e5ff, rgba(124,92,255,0.15))' }} />
          </div>

          <div className="space-y-16">
            {items.map((item, i) => (
              <div key={item.period} ref={el => { itemRefs.current[i] = el; }} className={`relative flex items-start gap-8 opacity-0 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                <div className={`ml-16 lg:ml-0 lg:w-1/2 ${i % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'}`}>
                  <span className="mb-2 block font-mono text-caption text-accent">{item.period}</span>
                  <h3 className="font-display text-lg lg:text-xl font-semibold text-dtl-fg tracking-tight">{item.title}</h3>
                </div>
                <div className="absolute left-6 lg:left-1/2 top-1 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-dtl-bg shadow-[0_0_10px_rgba(124,92,255,0.5)]" />
                <div className="hidden lg:block lg:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
