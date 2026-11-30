import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../content/portfolio';
import { quick, rise, spring, stagger } from '../lib/motion';
import { href } from '../lib/router';

export const navItems = [
  { path: '', label: 'Home' }, { path: 'about', label: 'About' }, { path: 'projects', label: 'Projects' },
  ...(portfolio.writeups.length ? [{ path: 'writeups', label: 'Write-ups' }] : []),
  { path: 'contact', label: 'Contact' },
];

export function Header({ section }: { section: string }) {
  const { identity } = portfolio;
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [section]);
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>('main, footer');
    behind.forEach(el => { el.inert = true; });
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    const onResize = () => { if (window.innerWidth >= 860) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      behind.forEach(el => { el.inert = false; });
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return <header className="sticky top-0 z-50 border-b border-line bg-canvas">
    <div className="mx-auto flex w-[min(100%-2.5rem,76rem)] items-center justify-between gap-4 py-3">
      <a href={href('')} className="group flex min-w-0 items-center gap-3 font-semibold text-glow">
        <span aria-hidden="true" className="bg-phosphor px-2 py-1.5 font-display text-xl/none font-normal text-ink transition-colors group-hover:bg-glow">{identity.initials}</span>
        <span className="truncate">{identity.shortName || identity.name}</span>
      </a>

      <nav aria-label="Main" className="hidden nav:block">
        <ul className="flex" onMouseLeave={() => setHover(null)}>
          {navItems.map(item => <li key={item.path} className="relative">
            <a href={href(item.path)} aria-current={section === item.path ? 'page' : undefined} onMouseEnter={() => setHover(item.path)}
              className="block px-4 py-2.5 transition-colors hover:text-glow aria-[current=page]:text-glow">{item.label}</a>
            {(hover ?? section) === item.path && <motion.span layoutId="nav-line" aria-hidden="true" className="absolute inset-x-3 bottom-0 h-0.5 bg-phosphor" transition={spring} />}
          </li>)}
        </ul>
      </nav>

      <button ref={button} type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}
        className="min-h-11 shrink-0 border border-line px-4 text-glow nav:hidden">{open ? 'Close' : 'Menu'}</button>
    </div>

    <AnimatePresence>
      {open && <motion.nav id="mobile-nav" aria-label="Main" className="absolute inset-x-0 top-full h-[calc(100dvh-4.2rem)] overflow-y-auto bg-canvas px-5 py-6 nav:hidden"
        initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={quick}>
        <motion.ul variants={stagger} initial="hidden" animate="shown">
          {navItems.map(item => <motion.li key={item.path} variants={rise}>
            <a href={href(item.path)} onClick={() => setOpen(false)} aria-current={section === item.path ? 'page' : undefined}
              className="block border-b border-line py-3 font-display text-4xl text-moss aria-[current=page]:text-phosphor">{item.label}</a>
          </motion.li>)}
        </motion.ul>
      </motion.nav>}
    </AnimatePresence>
  </header>;
}
