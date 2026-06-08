import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Simple SVG wordmarks rendered as text - clean monochrome
const brands = [
  { name: 'OpenAI', width: 80 },
  { name: 'Anthropic', width: 100 },
  { name: 'Vercel', width: 75 },
  { name: 'Linear', width: 65 },
  { name: 'Notion', width: 70 },
  { name: 'Figma', width: 60 },
  { name: 'GitHub', width: 70 },
  { name: 'HuggingFace', width: 120 },
  { name: 'Replicate', width: 85 },
  { name: 'Modal', width: 60 },
];

function BrandLogo({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center px-8 py-4 shrink-0">
      <span className="font-display text-lg lg:text-xl font-semibold text-white/20 hover:text-white/50 transition-colors duration-500 select-none tracking-tight whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export default function TrustSection() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: headerRef.current, start: 'top 85%' } }
    );
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  // Duplicate for seamless loop
  const allBrands = [...brands, ...brands];

  return (
    <section className="relative py-24 bg-dtl-bg overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

      <div ref={headerRef} className="mb-12 text-center opacity-0">
        <p className="font-mono text-caption text-dtl-muted">Trusted By Builders Worldwide</p>
      </div>

      {/* Infinite marquee */}
      <div className="relative w-full overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-dtl-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-dtl-bg to-transparent z-10 pointer-events-none" />

        <div className="marquee-track flex items-center">
          {allBrands.map((brand, i) => (
            <BrandLogo key={`${brand.name}-${i}`} name={brand.name} />
          ))}
        </div>
      </div>

      <p className="mt-10 text-center font-mono text-[11px] text-white/20">
        Inspired by the builders we admire
      </p>
    </section>
  );
}
