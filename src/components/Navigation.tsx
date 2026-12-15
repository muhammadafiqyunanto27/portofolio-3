import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import type { NavItem } from '@/data/portfolio';

interface NavigationProps {
  wordmark: string;
  items: NavItem[];
  email: string;
}

export default function Navigation({ wordmark, items, email }: NavigationProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <a
          href="/"
          data-cursor="link"
          className="group inline-flex items-center gap-2.5 focus-visible:outline-cobalt"
          aria-label={`${wordmark} — Home`}
        >
          <span className="grid h-7 w-7 grid-cols-2 grid-rows-2 gap-0.5 bg-ink p-1 transition-transform duration-300 group-hover:rotate-90">
            <span className="row-span-2 bg-paper" />
            <span className="bg-vermilion" />
            <span className="bg-lime" />
          </span>
          <span className="font-display text-lg font-bold tracking-[-0.04em] text-ink">
            {wordmark}
            <span className="text-vermilion">.03</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-cursor="link"
              className="group relative flex items-baseline gap-1.5 px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <span className="font-mono-meta text-[10px] text-stone transition-colors group-hover:text-lime">
                {item.index}
              </span>
              <span className="font-display tracking-tight">{item.label}</span>
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          data-cursor="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-ink bg-paper text-ink transition-colors hover:bg-ink hover:text-paper md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink bg-ink text-paper md:hidden"
          >
            <nav aria-label="Mobile Primary" className="flex flex-col px-4 py-6 sm:px-6">
              {items.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.22 }}
                  className="flex items-baseline justify-between border-b border-paper/15 py-4 font-display text-2xl font-bold tracking-tight text-paper transition-colors hover:text-lime"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-meta text-xs text-paper/60">{item.index}</span>
                </motion.a>
              ))}
              <a
                href={`mailto:${email}`}
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex items-center justify-between bg-vermilion px-4 py-3 font-mono-meta text-xs font-medium uppercase tracking-wider text-ink"
              >
                <span>{email}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
