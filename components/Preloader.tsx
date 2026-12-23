import React, { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from './MotionPrimitives';

const Preloader: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (prefersReduced || !visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 760);
    return () => window.clearTimeout(timer);
  }, [prefersReduced, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.44, ease: EDITORIAL_EASE },
          }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-gradient-to-br from-[#EE5A2C] to-[#D9461A] text-white pointer-events-none"
        >
          <div className="overflow-hidden px-4 py-2">
            <m.div
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
              className="flex items-baseline gap-0.5 font-display text-6xl sm:text-7xl font-extrabold tracking-[-0.04em]"
            >
              <span>B</span>
              <m.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.28, delay: 0.18, ease: EDITORIAL_EASE }}
                className="text-ink"
              >
                .
              </m.span>
            </m.div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
