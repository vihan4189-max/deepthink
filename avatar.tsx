import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'Research', href: '#research' },
  { label: 'Tools', href: '#tools' },
  { label: 'About', href: '#about' },
  { label: 'Careers', href: '#careers' },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 'top -80',
      end: 99999,
      onToggle: (self) => setIsScrolled(self.isActive),
    });
    return () => { trigger.kill(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 max-w-[90vw] w-auto ${
          isScrolled
            ? 'bg-[#0a0a0a]/70 backdrop-blur-2xl border border-white/[0.06] rounded-full shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className={`flex items-center ${isScrolled ? 'px-2 py-2' : 'px-6 py-3'} h-14`}>
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 mr-8 shrink-0">
            <img
              src="/logo.svg"
              alt="DeepThinking Labs"
              className="h-8 lg:h-10 w-auto"
            />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative px-3 py-1.5 text-[13px] font-medium text-dtl-muted hover:text-dtl-fg transition-colors duration-300 rounded-full hover:bg-white/[0.04]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center ml-6">
            <a
              href="#tools"
              onClick={(e) => handleNavClick(e, '#tools')}
              className="group inline-flex items-center gap-1.5 rounded-full bg-dtl-fg px-4 py-2 text-[13px] font-semibold text-dtl-bg transition-all duration-300 hover:bg-accent hover:text-white"
            >
              Launch App
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden ml-auto p-2 text-dtl-fg rounded-full hover:bg-white/[0.06] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-dtl-bg/98 backdrop-blur-2xl md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-2xl font-display font-semibold text-dtl-fg hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#tools"
              onClick={(e) => handleNavClick(e, '#tools')}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-dtl-fg px-6 py-3 text-base font-semibold text-dtl-bg"
            >
              Launch App
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
