import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import type { PortfolioData } from '@/data/portfolio';
import MagneticButton from './MagneticButton';

interface HeroSectionProps {
  hero: PortfolioData['hero'];
}

export default function HeroSection({ hero }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 48]);
  const blockY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -28]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-ink bg-paper"
      aria-label="Introduction"
    >
      <div className="mx-auto max-w-[1440px] px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-10 lg:pb-24 lg:pt-14">
        {/* Top metadata bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-stone">
          <span>{hero.eyebrow}</span>
          <span className="text-ink">{hero.studioNote}</span>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Oversized experimental typography */}
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(3.1rem,9.2vw,7.75rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em] text-ink">
              {hero.headlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden py-0.5">
                  <motion.span
                    initial={prefersReduced ? false : { y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.72,
                      delay: index * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${
                      index === 1
                        ? 'pl-[4%] text-vermilion sm:pl-[8%]'
                        : index === 2
                          ? 'pl-0'
                          : ''
                    }`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Statement + CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid grid-cols-1 gap-8 border-t border-rule pt-8 sm:mt-12 sm:grid-cols-12"
            >
              <p className="text-base leading-relaxed text-ink/90 sm:col-span-7 sm:text-lg">
                {hero.statement}
              </p>

              <div className="flex flex-wrap items-start gap-3 sm:col-span-5 sm:justify-end">
                <MagneticButton>
                  <a
                    href={hero.primaryCta.href}
                    data-cursor="button"
                    className="inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-paper transition-colors hover:bg-vermilion hover:text-ink"
                  >
                    <span>{hero.primaryCta.label}</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                </MagneticButton>

                <a
                  href={hero.secondaryCta.href}
                  data-cursor="link"
                  className="inline-flex items-center gap-2 border border-ink bg-paper px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-ink transition-colors hover:bg-lime"
                >
                  <span>{hero.secondaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right: Bold framed portrait with color-block overlap */}
          <div className="relative lg:col-span-4 lg:mt-4">
            <motion.div
              style={{ y: blockY }}
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-24 w-24 bg-vermilion sm:-bottom-4 sm:-left-4 sm:h-32 sm:w-32"
            />

            <motion.figure
              initial={prefersReduced ? false : { clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 border border-ink bg-ink"
            >
              <div className="overflow-hidden aspect-[4/5]">
                <motion.img
                  style={{ y: imageY }}
                  src={hero.portrait.src}
                  alt={hero.portrait.alt}
                  width={1000}
                  height={1250}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full scale-105 object-cover object-center grayscale contrast-110 transition-all duration-700 hover:grayscale-0"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-ink bg-paper px-3.5 py-2.5 font-mono-meta text-[10px] uppercase tracking-[0.12em] text-ink">
                <span>{hero.portrait.caption}</span>
                <span className="h-2.5 w-2.5 bg-vermilion" aria-hidden="true" />
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
