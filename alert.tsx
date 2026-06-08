import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: 'power3.inOut',
          onComplete,
        });
      },
    });

    tl.fromTo(logoRef.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' })
      .fromTo(textRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '-=0.2')
      .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 2.2, ease: 'power2.inOut' }, '-=0.1')
      .to({}, { duration: 0.3 });

    // Counter
    const proxy = { val: 0 };
    gsap.to(proxy, {
      val: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (percentRef.current) percentRef.current.textContent = `${Math.round(proxy.val)}%`;
      },
    });

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-dtl-bg">
      <div ref={logoRef} className="mb-10 opacity-0">
        <img src="/logo.svg" alt="DeepThinking Labs" className="h-12 w-auto" />
      </div>
      <div ref={textRef} className="mb-8 text-center opacity-0">
        <p className="font-mono text-caption text-dtl-muted">Initializing Future Systems</p>
      </div>
      <div className="w-56">
        <div className="flex justify-between mb-2">
          <span className="font-mono text-[11px] text-dtl-muted">Loading</span>
          <span ref={percentRef} className="font-mono text-[11px] text-accent">0%</span>
        </div>
        <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
          <div ref={barRef} className="h-full bg-gradient-to-r from-accent to-accent-cyan origin-left" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
    </div>
  );
}
