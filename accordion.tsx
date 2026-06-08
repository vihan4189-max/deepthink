import { Github, Twitter, Linkedin } from 'lucide-react';

const columns = [
  {
    title: 'Products',
    links: ['Vibe Coding', 'Research Tools', 'Intelligent Systems', 'Developer Experience'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Research', 'Blog'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'API Reference', 'Community', 'Support'],
  },
];

const socials = [
  { icon: <Github className="h-4 w-4" />, label: 'GitHub' },
  { icon: <Twitter className="h-4 w-4" />, label: 'X (Twitter)' },
  { icon: <Linkedin className="h-4 w-4" />, label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04] bg-dtl-bg">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20">
        <div className="grid gap-16 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="mb-6 inline-block">
              <img src="/logo.svg" alt="DeepThinking Labs" className="h-10 w-auto" />
            </a>
            <p className="mb-8 max-w-xs text-sm leading-relaxed text-dtl-muted">
              DeepThinking Labs exists at the intersection of research, engineering, and intelligence.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-dtl-muted transition-all duration-300 hover:border-accent/40 hover:text-accent hover:bg-accent/5"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-5 font-mono text-caption text-dtl-fg">{col.title}</h4>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="group relative inline-block text-sm text-dtl-muted transition-colors duration-300 hover:text-dtl-fg"
                    >
                      {link}
                      <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-20 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.04] pt-8">
          <p className="font-mono text-[11px] text-dtl-muted">
            &copy; {new Date().getFullYear()} DeepThinking Labs. Deep Thinking. Building The Future.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-mono text-[11px] text-dtl-muted hover:text-dtl-fg transition-colors">Privacy</a>
            <a href="#" className="font-mono text-[11px] text-dtl-muted hover:text-dtl-fg transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
