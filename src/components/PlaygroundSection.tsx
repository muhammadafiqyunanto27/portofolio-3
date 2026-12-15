import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw, Grid, Sparkles } from 'lucide-react';
import type { PortfolioData } from '@/data/portfolio';

interface PlaygroundSectionProps {
  playground: PortfolioData['playground'];
}

interface PalettePreset {
  id: string;
  label: string;
  bgClass: string;
  fgClass: string;
  accentClass: string;
  darkGrid: boolean;
}

const PRESETS: PalettePreset[] = [
  {
    id: 'paper-ink',
    label: 'Paper / Ink',
    bgClass: 'bg-paper',
    fgClass: 'text-ink',
    accentClass: 'bg-vermilion text-ink',
    darkGrid: false,
  },
  {
    id: 'vermilion-block',
    label: 'Vermilion Block',
    bgClass: 'bg-vermilion',
    fgClass: 'text-ink',
    accentClass: 'bg-ink text-paper',
    darkGrid: false,
  },
  {
    id: 'cobalt-print',
    label: 'Cobalt Print',
    bgClass: 'bg-cobalt',
    fgClass: 'text-paper',
    accentClass: 'bg-lime text-ink',
    darkGrid: true,
  },
  {
    id: 'carbon-lime',
    label: 'Carbon / Lime',
    bgClass: 'bg-ink',
    fgClass: 'text-lime',
    accentClass: 'bg-paper text-ink',
    darkGrid: true,
  },
];

export default function PlaygroundSection({ playground }: PlaygroundSectionProps) {
  const prefersReduced = useReducedMotion();
  const [text, setText] = useState(playground.defaultText);
  const [presetId, setPresetId] = useState<string>('carbon-lime');
  const [scale, setScale] = useState<number>(64);
  const [tracking, setTracking] = useState<number>(-4);
  const [slant, setSlant] = useState<number>(0);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [kinetic, setKinetic] = useState<boolean>(false);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const words = (text.trim() || playground.defaultText).split(/\s+/);

  const handleReset = () => {
    setText(playground.defaultText);
    setPresetId('carbon-lime');
    setScale(64);
    setTracking(-4);
    setSlant(0);
    setShowGrid(true);
    setKinetic(false);
  };

  return (
    <section id="playground" className="border-b border-ink bg-paper py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-ink pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-stone">
              {playground.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-ink sm:text-6xl">
              {playground.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-stone">{playground.intro}</p>
        </div>

        {/* Interactive Lab Grid */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 border border-ink lg:grid-cols-12"
        >
          {/* Controls */}
          <div className="space-y-6 border-b border-ink bg-paper p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div>
              <label
                htmlFor="playground-text"
                className="block font-mono-meta text-[11px] uppercase tracking-[0.14em] text-stone"
              >
                Specimen Text
              </label>
              <input
                id="playground-text"
                type="text"
                value={text}
                maxLength={42}
                onChange={(e) => setText(e.target.value)}
                className="mt-2 w-full border border-ink bg-paper px-3.5 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-ink focus:border-cobalt focus:outline-none"
              />
            </div>

            <div>
              <span className="block font-mono-meta text-[11px] uppercase tracking-[0.14em] text-stone">
                Color-Block Composition
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {PRESETS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-cursor="button"
                    onClick={() => setPresetId(item.id)}
                    aria-pressed={presetId === item.id}
                    className={`border px-3 py-2 text-left font-mono-meta text-[11px] uppercase tracking-wider transition-colors ${
                      presetId === item.id
                        ? 'border-ink bg-ink text-paper'
                        : 'border-rule bg-paper text-ink hover:border-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 border-t border-rule pt-4">
              <div>
                <div className="flex justify-between font-mono-meta text-[11px] uppercase tracking-wider text-stone">
                  <label htmlFor="lab-scale">Scale</label>
                  <span className="text-ink">{scale}px</span>
                </div>
                <input
                  id="lab-scale"
                  type="range"
                  min={32}
                  max={96}
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="mt-1.5 w-full accent-ink"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono-meta text-[11px] uppercase tracking-wider text-stone">
                  <label htmlFor="lab-tracking">Tracking</label>
                  <span className="text-ink">{tracking / 100}em</span>
                </div>
                <input
                  id="lab-tracking"
                  type="range"
                  min={-8}
                  max={12}
                  value={tracking}
                  onChange={(e) => setTracking(Number(e.target.value))}
                  className="mt-1.5 w-full accent-ink"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono-meta text-[11px] uppercase tracking-wider text-stone">
                  <label htmlFor="lab-slant">Skew</label>
                  <span className="text-ink">{slant}deg</span>
                </div>
                <input
                  id="lab-slant"
                  type="range"
                  min={-12}
                  max={12}
                  value={slant}
                  onChange={(e) => setSlant(Number(e.target.value))}
                  className="mt-1.5 w-full accent-ink"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-rule pt-4">
              <button
                type="button"
                data-cursor="button"
                aria-pressed={showGrid}
                onClick={() => setShowGrid((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono-meta text-[11px] uppercase tracking-wider ${
                  showGrid
                    ? 'border-ink bg-lime text-ink'
                    : 'border-rule bg-paper text-ink hover:border-ink'
                }`}
              >
                <Grid className="h-3.5 w-3.5" />
                <span>Grid</span>
              </button>

              <button
                type="button"
                data-cursor="button"
                aria-pressed={kinetic}
                onClick={() => setKinetic((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono-meta text-[11px] uppercase tracking-wider ${
                  kinetic
                    ? 'border-ink bg-vermilion text-ink'
                    : 'border-rule bg-paper text-ink hover:border-ink'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Kinetic</span>
              </button>

              <button
                type="button"
                data-cursor="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 border border-rule bg-paper px-3 py-2 font-mono-meta text-[11px] uppercase tracking-wider text-ink hover:border-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Live Poster Canvas */}
          <div
            className={`relative flex min-h-[360px] flex-col justify-between overflow-hidden p-6 transition-colors duration-300 sm:min-h-[440px] sm:p-10 lg:col-span-8 ${preset.bgClass} ${
              showGrid
                ? preset.darkGrid
                  ? 'playground-grid-bg-dark'
                  : 'playground-grid-bg'
                : ''
            }`}
          >
            <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.16em]">
              <span className={`px-2.5 py-1 font-medium ${preset.accentClass}`}>
                SPECIMEN 03 / LIVE
              </span>
              <span className={preset.fgClass}>
                {scale}PX · {tracking / 100}EM · {slant}DEG
              </span>
            </div>

            <div className="my-auto py-8">
              <div
                className={`font-display font-bold uppercase leading-[0.9] break-words ${preset.fgClass}`}
                style={{
                  fontSize: `clamp(2rem, ${Math.round(scale * 0.11)}vw, ${scale}px)`,
                  letterSpacing: `${tracking / 100}em`,
                  transform: `skewX(${slant}deg)`,
                }}
              >
                {words.map((word, index) => (
                  <motion.span
                    key={`${word}-${index}`}
                    animate={
                      kinetic && !prefersReduced
                        ? { y: [0, -8, 0] }
                        : { y: 0 }
                    }
                    transition={
                      kinetic && !prefersReduced
                        ? {
                            duration: 1.6,
                            repeat: Infinity,
                            delay: index * 0.14,
                            ease: 'easeInOut',
                          }
                        : { duration: 0.2 }
                    }
                    className="mr-3 inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-current/20 pt-3 font-mono-meta text-[10px] uppercase tracking-[0.14em] opacity-80">
              <span className={preset.fgClass}>SPACE GROTESK 700 — NEO-MODERNIST GRID</span>
              <span className={preset.fgClass}>KESTEN.03</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
