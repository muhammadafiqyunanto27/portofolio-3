import { motion, useReducedMotion } from 'framer-motion';
import type { PortfolioData } from '@/data/portfolio';

interface AboutSectionProps {
  about: PortfolioData['about'];
}

export default function AboutSection({ about }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="about" className="border-b border-ink bg-ink py-16 text-paper sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top row */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div {...fadeUp(0)} className="lg:col-span-7">
            <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-lime">
              {about.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-paper sm:text-6xl">
              {about.heading}
            </h2>
            <p className="mt-6 text-xl font-medium leading-snug text-paper/95 sm:text-2xl">
              {about.lead}
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-paper/75">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Three sharp editorial principles */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-paper/20 pt-8 sm:grid-cols-3">
              {about.principles.map((item, idx) => (
                <motion.div
                  key={item.code}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="font-mono-meta text-[11px] uppercase tracking-widest text-lime">
                    {item.code}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper/70">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Supporting studio photography */}
          <motion.div {...fadeUp(0.1)} className="lg:col-span-5">
            <figure className="border border-paper/25 bg-paper/5">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={about.portrait.src}
                  alt={about.portrait.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-paper/20 px-4 py-3 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-paper/70">
                <span>{about.portrait.caption}</span>
                <span className="h-2 w-2 bg-lime" aria-hidden="true" />
              </figcaption>
            </figure>

            {/* Experience timeline */}
            <div className="mt-10 border-t border-paper/25 pt-6">
              <h3 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-lime">
                EXPERIENCE TIMELINE
              </h3>
              <ol className="mt-5 divide-y divide-paper/15">
                {about.experience.map((exp, idx) => (
                  <motion.li
                    key={`${exp.period}-${exp.organization}`}
                    initial={prefersReduced ? false : { opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="py-4 first:pt-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-lg font-bold text-paper">
                        {exp.role}
                      </span>
                      <span className="font-mono-meta text-[11px] uppercase tracking-wider text-lime">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 font-mono-meta text-xs text-paper/70">
                      {exp.organization} — {exp.location}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-paper/75">{exp.focus}</p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
