import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const SESSION_KEY = 'kesten-03-intro-seen';

export default function PageLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const html = document.documentElement;
    const staticCurtain = document.getElementById('initial-loader-curtain');

    const cleanupStaticCurtain = () => {
      if (staticCurtain) {
        staticCurtain.style.display = 'none';
      }
      delete html.dataset.introLoading;
    };

    if (prefersReduced) {
      cleanupStaticCurtain();
      return;
    }

    let shouldShow = html.dataset.introLoading === 'true';
    try {
      if (!shouldShow && sessionStorage.getItem(SESSION_KEY) !== '1') {
        shouldShow = true;
      }
      if (shouldShow) {
        sessionStorage.setItem(SESSION_KEY, '1');
      }
    } catch {
      // Ignore storage restrictions
    }

    if (!shouldShow) {
      cleanupStaticCurtain();
      return;
    }

    setVisible(true);

    // Once React overlay is mounted on top (z-120), hide the static pre-hydration curtain
    // so the exit slide-up reveals the real page cleanly.
    const hideCurtainTimer = window.setTimeout(() => {
      if (staticCurtain) {
        staticCurtain.style.display = 'none';
      }
    }, 30);

    let frame = 0;
    const totalFrames = 36;
    const interval = window.setInterval(() => {
      frame += 1;
      const eased = Math.min(100, Math.round((1 - Math.pow(1 - frame / totalFrames, 3)) * 100));
      setProgress(eased);
      if (frame >= totalFrames) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setVisible(false);
          delete html.dataset.introLoading;
        }, 240);
      }
    }, 28);

    return () => {
      window.clearTimeout(hideCurtainTimer);
      window.clearInterval(interval);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading PORTOFOLIO-3"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-ink px-6 py-8 text-paper sm:px-10 sm:py-10"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-paper/20 pb-4 font-mono-meta text-xs uppercase tracking-[0.16em]">
            <div className="flex items-center gap-3">
              <motion.span
                initial={{ rotate: 0 }}
                animate={{ rotate: 90 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="grid h-6 w-6 grid-cols-2 grid-rows-2 gap-0.5 bg-paper p-0.5"
              >
                <span className="row-span-2 bg-ink" />
                <span className="bg-vermilion" />
                <span className="bg-lime" />
              </motion.span>
              <span className="font-display text-sm font-bold tracking-tight text-paper">
                KESTEN<span className="text-vermilion">.03</span>
              </span>
            </div>
            <span className="text-lime">
              {progress < 100 ? 'CALIBRATING GRID' : 'SYSTEM READY'}
            </span>
          </div>

          {/* Center oversized counter */}
          <div className="my-auto flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-2xl font-bold uppercase leading-tight tracking-tight text-paper/85 sm:text-4xl"
              >
                NEO-MODERNIST
                <br />
                DIGITAL PLAYGROUND
              </motion.p>
            </div>

            <div className="font-display text-[clamp(4.5rem,16vw,11rem)] font-bold leading-[0.82] tracking-[-0.06em] tabular-nums text-paper">
              {String(progress).padStart(3, '0')}
              <span className="text-vermilion">%</span>
            </div>
          </div>

          {/* Bottom progress rule */}
          <div className="space-y-3">
            <div className="h-2 w-full overflow-hidden bg-paper/15">
              <motion.div
                className="h-full bg-vermilion"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear', duration: 0.05 }}
              />
            </div>
            <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.16em] text-paper/60">
              <span>AMSTERDAM / TOKYO</span>
              <span>PORTOFOLIO-3</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
