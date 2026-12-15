import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorVariant = 'default' | 'link' | 'button' | 'project';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.45 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    reducedMotion.addEventListener('change', updateEnabled);

    return () => {
      finePointer.removeEventListener('change', updateEnabled);
      reducedMotion.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      if (!visible) setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setVariant('default');
        setLabel('');
        return;
      }

      const cursorEl = target.closest<HTMLElement>('[data-cursor]');
      if (cursorEl) {
        const mode = cursorEl.dataset.cursor as CursorVariant | undefined;
        const customLabel = cursorEl.dataset.cursorLabel ?? '';
        if (mode === 'project' || mode === 'button' || mode === 'link') {
          setVariant(mode);
          setLabel(customLabel);
          return;
        }
      }

      if (target.closest('button, [role="button"]')) {
        setVariant('button');
        setLabel('');
        return;
      }

      if (target.closest('a[href]')) {
        setVariant('link');
        setLabel('');
        return;
      }

      setVariant('default');
      setLabel('');
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  const sizes: Record<CursorVariant, { width: number; height: number; bg: string; border: string }> =
    {
      default: {
        width: 14,
        height: 14,
        bg: 'rgba(23, 23, 23, 0.9)',
        border: '1px solid rgba(241, 240, 232, 0.7)',
      },
      link: {
        width: 34,
        height: 34,
        bg: 'rgba(52, 87, 255, 0.16)',
        border: '1.5px solid #3457FF',
      },
      button: {
        width: 44,
        height: 44,
        bg: 'rgba(255, 92, 53, 0.18)',
        border: '1.5px solid #FF5C35',
      },
      project: {
        width: 84,
        height: 84,
        bg: '#D6F36A',
        border: '1.5px solid #171717',
      },
    };

  const current = sizes[variant];

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        width: current.width,
        height: current.height,
        backgroundColor: current.bg,
        border: current.border,
      }}
      transition={{
        type: 'spring',
        stiffness: 360,
        damping: 28,
        mass: 0.4,
      }}
    >
      {variant === 'project' && (
        <span className="font-mono-meta text-[10px] font-medium uppercase tracking-widest text-ink">
          {label || 'VIEW'}
        </span>
      )}
    </motion.div>
  );
}
