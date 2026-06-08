import { useEffect, useRef, useState } from 'react';
import { Rocket, FlaskConical, Users, Infinity } from 'lucide-react';
import gsap from 'gsap';

interface StatItem {
  icon: React.ReactNode;
  value: string;
  numericTarget: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  { icon: <Rocket className="h-4 w-4" />, value: '25', numericTarget: 25, suffix: '+', label: 'Tools Built' },
  { icon: <FlaskConical className="h-4 w-4" />, value: '10', numericTarget: 10, suffix: '+', label: 'Research Projects' },
  { icon: <Users className="h-4 w-4" />, value: '2', numericTarget: 2, suffix: 'K+', label: 'Developers' },
  { icon: <Infinity className="h-4 w-4" />, value: '\u221e', numericTarget: 0, suffix: '', label: 'Possibilities' },
];

export default function StatsPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!panelRef.current || hasAnimated.current) return;
    hasAnimated.current = true;

    gsap.fromTo(panelRef.current,
      { opacity: 0, x: 30, scale: 0.98 },
      { opacity: 1, x: 0, scale: 1, duration: 1, delay: 1.0, ease: 'expo.out' }
    );

    stats.forEach((stat, i) => {
      if (stat.numericTarget === 0) {
        setCounts(prev => { const n = [...prev]; n[i] = -1; return n; });
        return;
      }
      const proxy = { val: 0 };
      gsap.to(proxy, {
        val: stat.numericTarget,
        duration: 2,
        delay: 1.4 + i * 0.12,
        ease: 'power2.out',
        onUpdate: () => {
          setCounts(prev => { const n = [...prev]; n[i] = Math.round(proxy.val); return n; });
        },
      });
    });
  }, []);

  return (
    <div ref={panelRef} className="glass-panel rounded-2xl p-6 opacity-0 min-w-[220px]">
      <div className="mb-5 border-b border-white/5 pb-4">
        <p className="font-mono text-caption text-dtl-muted">Building the</p>
        <p className="font-mono text-caption text-dtl-fg">Future, Together.</p>
      </div>
      <div className="space-y-5">
        {stats.map((stat, i) => (
          <div key={stat.label} className="flex items-center gap-3.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-accent">
              {stat.icon}
            </div>
            <div>
              <p className="font-display text-xl font-bold text-dtl-fg tabular-nums tracking-tight">
                {counts[i] === -1 ? '\u221e' : `${counts[i]}${stat.suffix}`}
              </p>
              <p className="text-[11px] text-dtl-muted">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
