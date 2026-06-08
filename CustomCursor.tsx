import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltCard from '../components/TiltCard';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    label: 'VIBE CODING TOOLS',
    headline: 'Code With Intention.',
    description: 'AI-powered environments that transform ideas into production-ready software.',
    image: '/images/card-vibe-coding.jpg',
  },
  {
    label: 'RESEARCH TOOLS',
    headline: 'Explore. Understand. Innovate.',
    description: 'Advanced tools designed to accelerate scientific discovery and exploration.',
    image: '/images/card-research.jpg',
  },
  {
    label: 'INTELLIGENT SYSTEMS',
    headline: 'AI That Thinks With You.',
    description: 'Systems engineered to extend human reasoning and creativity.',
    image: '/images/card-intelligent.jpg',
  },
  {
    label: 'DEVELOPER EXPERIENCE',
    headline: 'Built For Builders.',
    description: 'Elegant infrastructure and workflows for modern creators.',
    image: '/images/card-developer.jpg',
  },
];

export default function WhatWeBuildSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 1024;

    // Header reveal
    gsap.fromTo(headerRef.current?.children || [],
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%', toggleActions: 'play none none none' },
      }
    );

    // Desktop: horizontal pinned scroll
    if (!isMobile && !prefersReduced && trackRef.current && pinWrapRef.current) {
      const track = trackRef.current;
      const totalWidth = track.scrollWidth - window.innerWidth + 200;

      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: pinWrapRef.current,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Parallax on inner images
      const images = track.querySelectorAll('img');
      images.forEach((img) => {
        gsap.to(img, {
          x: 30,
          ease: 'none',
          scrollTrigger: {
            trigger: img,
            containerAnimation: gsap.getById && gsap.getById('horizontal') || undefined,
            start: 'left right',
            end: 'right left',
            scrub: 1,
          },
        });
      });
    } else {
      // Mobile: vertical stack with stagger
      const cardEls = sectionRef.current?.querySelectorAll('.tilt-card-wrapper');
      if (cardEls) {
        gsap.fromTo(cardEls,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 0.8, stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
          }
        );
      }
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <section ref={sectionRef} id="products" className="relative py-32 bg-dtl-bg overflow-hidden">
      {/* SVG divider from hero */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      {/* Header */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-16">
        <div ref={headerRef}>
          <p className="mb-4 font-mono text-caption text-accent">WHAT WE BUILD</p>
          <h2 className="max-w-lg font-display text-h2 font-semibold text-dtl-fg tracking-tight">
            Building systems that transform ideas into innovation.
          </h2>
        </div>
      </div>

      {/* Horizontal scroll track (desktop) / Vertical grid (mobile) */}
      <div ref={pinWrapRef} className="lg:min-h-[100dvh] lg:flex lg:items-center">
        <div
          ref={trackRef}
          className="flex gap-6 px-6 lg:px-8 lg:flex-nowrap lg:w-max"
          style={{ willChange: 'transform' }}
        >
          {cards.map((card, i) => (
            <div key={card.label} className="tilt-card-wrapper w-[85vw] sm:w-[60vw] lg:w-[380px] shrink-0 opacity-0 lg:opacity-100">
              <TiltCard
                label={card.label}
                headline={card.headline}
                description={card.description}
                image={card.image}
                index={i}
              />
            </div>
          ))}
          {/* Spacer for scroll end */}
          <div className="hidden lg:block w-[20vw] shrink-0" />
        </div>
      </div>
    </section>
  );
}
