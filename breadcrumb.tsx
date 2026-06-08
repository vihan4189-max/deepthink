import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface TiltCardProps {
  label: string;
  headline: string;
  description: string;
  image: string;
  index: number;
}

export default function TiltCard({ label, headline, description, image, index }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(700px) rotateX(0deg) rotateY(0deg)');
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -6;
    const rotateY = ((x - cx) / cx) * 6;
    setTransform(`perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative cursor-pointer"
      style={{ transform: transform, transition: 'transform 0.25s ease-out' }}
    >
      <div
        className={`relative overflow-hidden rounded-2xl glass-panel transition-all duration-400 ${
          isHovered ? 'shadow-glow border-white/[0.12]' : ''
        }`}
        style={{ transitionDelay: `${index * 50}ms` }}
      >
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <img
            src={image}
            alt={headline}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dtl-bg via-dtl-bg/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative p-6">
          <p className="mb-3 font-mono text-caption text-accent">{label}</p>
          <h3 className="mb-3 font-display text-xl font-semibold text-dtl-fg leading-tight tracking-tight">
            {headline}
          </h3>
          <p className="mb-5 text-sm leading-relaxed text-dtl-muted">
            {description}
          </p>
          <div className="flex items-center justify-center h-9 w-9 rounded-full border border-dtl-border transition-all duration-300 group-hover:border-accent group-hover:bg-accent/10">
            <ArrowUpRight className="h-4 w-4 text-dtl-fg transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
