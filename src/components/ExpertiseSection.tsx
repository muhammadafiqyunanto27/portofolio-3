import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { PortfolioData } from '@/data/portfolio';

interface ExpertiseSectionProps {
  expertise: PortfolioData['expertise'];
}

export default function ExpertiseSection({ expertise }: ExpertiseSectionProps) {
  const [activeId, setActiveId] = useState(expertise.items[0]?.id ?? '');
  const prefersReduced = useReducedMotion();

  const activeItem =
    expertise.items.find((item) => item.id === activeId) ?? expertise.items[0];

  return (
    <section id="expertise" className="border-b border-ink bg-paper py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-ink pb-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-cobalt">
              {expertise.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-ink sm:text-6xl">
              {expertise.heading}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-stone lg:col-span-5 lg:text-right">
            {expertise.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 border border-ink lg:grid-cols-12">
          {/* Left selector column */}
          <div
            role="tablist"
            aria-label="Expertise disciplines"
            className="divide-y divide-ink border-b border-ink lg:col-span-5 lg:border-b-0 lg:border-r"
          >
            {expertise.items.map((item) => {
              const isActive = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`expertise-panel-${item.id}`}
                  id={`expertise-tab-${item.id}`}
                  data-cursor="button"
                  onClick={() => setActiveId(item.id)}
                  className={`group flex w-full items-center justify-between px-6 py-6 text-left transition-colors sm:px-7 ${
                    isActive
                      ? 'bg-cobalt text-paper'
                      : 'bg-paper text-ink hover:bg-ink hover:text-paper'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono-meta text-xs ${
                        isActive ? 'text-paper/80' : 'text-stone group-hover:text-paper/70'
                      }`}
                    >
                      {item.code}
                    </span>
                    <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-5 w-5 shrink-0 transition-transform ${
                      isActive ? 'translate-x-1' : 'group-hover:translate-x-1'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right active discipline detail panel */}
          <div className="flex flex-col justify-between bg-paper p-6 sm:p-10 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                id={`expertise-panel-${activeItem.id}`}
                role="tabpanel"
                aria-labelledby={`expertise-tab-${activeItem.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between border-b border-rule pb-4 font-mono-meta text-xs uppercase tracking-[0.14em] text-cobalt">
                  <span>DISCIPLINE {activeItem.code}</span>
                  <span>{activeItem.artifactLabel}</span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
                  {activeItem.lead}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink/80">
                  {activeItem.description}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeItem.capabilities.map((cap, index) => (
                    <div
                      key={cap}
                      className="flex items-baseline gap-3 border border-rule px-4 py-3"
                    >
                      <span className="font-mono-meta text-[11px] text-cobalt">
                        0{index + 1}
                      </span>
                      <span className="font-display text-sm font-bold text-ink">{cap}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-l-4 border-cobalt bg-ink/5 px-4 py-3.5">
                  <p className="font-mono-meta text-[11px] uppercase tracking-widest text-stone">
                    {activeItem.artifactLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">{activeItem.artifactNote}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
