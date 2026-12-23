import React, { useEffect, useState } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

type CursorVariant = 'default' | 'interactive' | 'view';

const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine)');
    const syncPointer = () => setEnabled(mediaQuery.matches);
    syncPointer();
    mediaQuery.addEventListener('change', syncPointer);

    return () => mediaQuery.removeEventListener('change', syncPointer);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="view"]')) {
        setVariant('view');
      } else if (
        target.closest('a, button, input, textarea, [role="tab"], [role="button"]')
      ) {
        setVariant('interactive');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !isVisible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[180] hidden lg:block">
      <m.div
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-ink"
        style={{
          x: rawX,
          y: rawY,
          opacity: variant === 'view' ? 0 : 1,
        }}
      />

      <m.div
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border border-ink/40 transition-[background-color,border-color] duration-200"
        animate={{
          width: variant === 'view' ? 68 : variant === 'interactive' ? 44 : 28,
          height: variant === 'view' ? 68 : variant === 'interactive' ? 44 : 28,
          marginLeft: variant === 'view' ? -34 : variant === 'interactive' ? -22 : -14,
          marginTop: variant === 'view' ? -34 : variant === 'interactive' ? -22 : -14,
          backgroundColor:
            variant === 'view'
              ? 'rgba(18, 18, 18, 0.92)'
              : variant === 'interactive'
                ? 'rgba(238, 90, 44, 0.14)'
                : 'rgba(18, 18, 18, 0)',
          borderColor:
            variant === 'view'
              ? 'rgba(18, 18, 18, 0.95)'
              : variant === 'interactive'
                ? 'rgba(238, 90, 44, 0.7)'
                : 'rgba(18, 18, 18, 0.35)',
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        style={{ x: ringX, y: ringY }}
      >
        {variant === 'view' && (
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
            View
          </span>
        )}
      </m.div>
    </div>
  );
};

export default CustomCursor;
