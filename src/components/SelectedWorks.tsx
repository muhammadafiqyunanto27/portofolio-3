import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolio';

interface SelectedWorksProps {
  projects: ProjectItem[];
}

export default function SelectedWorks({ projects }: SelectedWorksProps) {
  const prefersReduced = useReducedMotion();
  const [p1, p2, p3, p4] = projects;

  const revealProps = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="works" className="border-b border-ink bg-paper py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-ink pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-stone">
              01 / SELECTED WORKS (2024—2026)
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-ink sm:text-6xl">
              FOUR SYSTEMS IN PRACTICE
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-stone">
            Each commission pairs a bespoke editorial grid with tactile digital interaction. Click any project to inspect the full case study.
          </p>
        </div>

        {/* Project 01: Full-width asymmetric editorial spread (Vermilion accent) */}
        {p1 && (
          <motion.article {...revealProps(0)} className="mb-12 lg:mb-16">
            <a
              href={`/work/${p1.slug}`}
              data-cursor="project"
              data-cursor-label="CASE 01"
              className="group grid grid-cols-1 border border-ink bg-paper transition-colors lg:grid-cols-12"
            >
              <div className="relative overflow-hidden border-b border-ink bg-ink lg:col-span-7 lg:border-b-0 lg:border-r">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={p1.heroImage.src}
                    alt={p1.heroImage.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <span className="absolute left-0 top-0 bg-vermilion px-3.5 py-1.5 font-mono-meta text-xs font-medium uppercase tracking-widest text-ink">
                  {p1.index} / {p1.year}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <div className="flex items-center justify-between font-mono-meta text-[11px] uppercase tracking-[0.14em] text-stone">
                    <span>{p1.discipline}</span>
                    <span>{p1.client}</span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.03em] text-ink transition-colors group-hover:text-vermilion sm:text-5xl">
                    {p1.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-ink/85">{p1.summary}</p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-rule pt-5">
                  <span className="font-mono-meta text-xs uppercase tracking-wider text-ink">
                    Read Case Study
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-ink bg-paper text-ink transition-colors group-hover:bg-vermilion">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </a>
          </motion.article>
        )}

        {/* Row 2: Asymmetric 5 / 7 split — Project 02 (Cobalt spine) + Project 03 (Lime offset block) */}
        <div className="mb-12 grid grid-cols-1 gap-10 lg:mb-16 lg:grid-cols-12 lg:gap-8">
          {p2 && (
            <motion.article {...revealProps(0.06)} className="lg:col-span-5">
              <a
                href={`/work/${p2.slug}`}
                data-cursor="project"
                data-cursor-label="CASE 02"
                className="group flex h-full flex-col border border-ink bg-paper"
              >
                <div className="grid grid-cols-12 border-b border-ink">
                  <div className="col-span-2 flex flex-col items-center justify-between border-r border-ink bg-cobalt py-4 text-paper">
                    <span className="font-mono-meta text-xs font-medium">{p2.index}</span>
                    <span className="font-mono-meta text-[10px] tracking-widest [writing-mode:vertical-rl]">
                      {p2.year}
                    </span>
                  </div>
                  <div className="col-span-10 overflow-hidden bg-ink">
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={p2.heroImage.src}
                        alt={p2.heroImage.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-stone">
                      {p2.discipline}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-ink transition-colors group-hover:text-cobalt">
                      {p2.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/85">{p2.summary}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-rule pt-4 font-mono-meta text-xs uppercase tracking-wider text-ink">
                    <span>{p2.client}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </a>
            </motion.article>
          )}

          {p3 && (
            <motion.article {...revealProps(0.12)} className="lg:col-span-7 lg:pt-12">
              <a
                href={`/work/${p3.slug}`}
                data-cursor="project"
                data-cursor-label="CASE 03"
                className="group block border border-ink bg-lime p-5 sm:p-7"
              >
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-ink pb-4">
                  <h3 className="font-display text-3xl font-bold uppercase tracking-[-0.03em] text-ink sm:text-4xl">
                    {p3.title}
                  </h3>
                  <span className="font-mono-meta text-xs uppercase tracking-widest text-ink">
                    {p3.index} — {p3.year}
                  </span>
                </div>

                <div className="overflow-hidden border border-ink bg-ink">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={p3.heroImage.src}
                      alt={p3.heroImage.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
                  <p className="text-sm leading-relaxed text-ink sm:col-span-8">
                    {p3.summary}
                  </p>
                  <div className="flex items-center justify-between sm:col-span-4 sm:justify-end sm:gap-2">
                    <span className="font-mono-meta text-xs font-medium uppercase tracking-wider text-ink">
                      Explore
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center bg-ink text-paper transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </a>
            </motion.article>
          )}
        </div>

        {/* Project 04: Wide monolithic crop with inverted Carbon Ink caption block */}
        {p4 && (
          <motion.article {...revealProps(0.08)}>
            <a
              href={`/work/${p4.slug}`}
              data-cursor="project"
              data-cursor-label="CASE 04"
              className="group grid grid-cols-1 border border-ink bg-ink text-paper lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <div className="flex items-center justify-between font-mono-meta text-[11px] uppercase tracking-[0.14em] text-paper/65">
                    <span>
                      {p4.index} / {p4.year}
                    </span>
                    <span>{p4.discipline}</span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.03em] text-paper transition-colors group-hover:text-lime sm:text-5xl">
                    {p4.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-paper/80">{p4.summary}</p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-paper/20 pt-5">
                  <span className="font-mono-meta text-xs uppercase tracking-wider text-lime">
                    {p4.client}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-paper/40 text-paper transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </div>

              <div className="overflow-hidden border-t border-paper/20 lg:col-span-7 lg:border-l lg:border-t-0">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={p4.heroImage.src}
                    alt={p4.heroImage.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </a>
          </motion.article>
        )}
      </div>
    </section>
  );
}
