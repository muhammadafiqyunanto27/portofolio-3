import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioData } from '@/data/portfolio';
import MagneticButton from './MagneticButton';

interface ContactSectionProps {
  contact: PortfolioData['contact'];
  wordmark: string;
}

export default function ContactSection({ contact, wordmark }: ContactSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-vermilion">
          {contact.eyebrow}
        </p>

        <div className="mt-4 overflow-hidden">
          <motion.h2
            initial={prefersReduced ? false : { y: '100%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl font-display text-[clamp(2.5rem,7.5vw,6.25rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em] text-paper"
          >
            {contact.headline}
          </motion.h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-paper/20 pt-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="max-w-md text-base leading-relaxed text-paper/80">{contact.subline}</p>
            <div className="mt-6">
              <MagneticButton>
                <a
                  href={`mailto:${contact.email}`}
                  data-cursor="button"
                  className="inline-flex items-center gap-3 bg-vermilion px-6 py-4 font-display text-lg font-bold tracking-tight text-ink transition-colors hover:bg-lime sm:text-xl"
                >
                  <span>{contact.email}</span>
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-paper/60">
              CHANNELS — {contact.locationNote}
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {contact.socials.map((social, idx) => (
                <motion.li
                  key={social.label}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    className="group flex items-center justify-between border border-paper/20 px-4 py-3 transition-colors hover:border-lime hover:bg-lime hover:text-ink"
                  >
                    <div>
                      <span className="block font-display text-sm font-bold">{social.label}</span>
                      <span className="font-mono-meta text-[11px] opacity-70">{social.handle}</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-paper/20 pt-6 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-paper/60 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-bold text-paper">
              {wordmark}
              <span className="text-vermilion">.03</span>
            </span>
            <span>© {new Date().getFullYear()}</span>
          </div>
          <p>{contact.colophon}</p>
        </div>
      </div>
    </footer>
  );
}
