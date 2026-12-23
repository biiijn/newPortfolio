import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  animate,
  cancelFrame,
  frame,
  m,
  type MotionValue,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export const modalBackdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24, ease: EDITORIAL_EASE } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EDITORIAL_EASE } },
};

export const modalPanelVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.34, ease: EDITORIAL_EASE },
  },
  exit: {
    opacity: 0,
    y: 12,
    scale: 0.98,
    transition: { duration: 0.22, ease: EDITORIAL_EASE },
  },
};

export function usePrefersReducedMotion(): boolean {
  const reduced = useReducedMotion();
  return Boolean(reduced);
}

/**
 * Global Lenis smooth scroll synced to Framer Motion's `frame.update` loop.
 * Automatically disabled when `prefers-reduced-motion: reduce` is active.
 */
export const LenisController: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.095,
      smoothWheel: true,
    });

    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    const update = (data: { timestamp: number }) => {
      lenis.raf(data.timestamp);
    };

    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
      delete (window as Window & { __lenis?: Lenis }).__lenis;
    };
  }, [prefersReduced]);

  return null;
};

export function scrollToTarget(targetId: string, prefersReduced = false) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
  if (lenis && !prefersReduced) {
    lenis.scrollTo(el, { offset: -84, duration: 1.05 });
  } else {
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  }
}

/**
 * Hardware-accelerated scroll progress bar inside header.
 */
export const ScrollProgressBar: React.FC<{ onOrange?: boolean }> = ({ onOrange = false }) => {
  const { scrollYProgress } = useScroll();
  const prefersReduced = usePrefersReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left pointer-events-none ${
        onOrange ? 'bg-white/70' : 'bg-primary'
      }`}
      style={{ scaleX: prefersReduced ? scrollYProgress : smoothProgress }}
    />
  );
};

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'clip' | 'none';
  className?: string;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}) => {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    direction === 'up'
      ? { opacity: 0, y: 24 }
      : direction === 'left'
        ? { opacity: 0, x: -24 }
        : direction === 'right'
          ? { opacity: 0, x: 24 }
          : direction === 'clip'
            ? { opacity: 0, clipPath: 'inset(0 0 14% 0)', y: 12 }
            : { opacity: 0 };

  const target =
    direction === 'clip'
      ? { opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 }
      : { opacity: 1, x: 0, y: 0 };

  return (
    <m.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay: delay / 1000,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
};

interface MaskedHeadlineLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const MaskedHeadlineLine: React.FC<MaskedHeadlineLineProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <m.span
        initial={{ y: '108%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.72,
          delay,
          ease: EDITORIAL_EASE,
        }}
        className={`block will-change-transform ${className}`}
      >
        {children}
      </m.span>
    </span>
  );
};

interface ScrubbedWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isMutedTone: boolean;
}

const ScrubbedWord: React.FC<ScrubbedWordProps> = ({
  word,
  progress,
  range,
  isMutedTone,
}) => {
  const opacity = useTransform(progress, range, [0.24, 1]);

  return (
    <m.span
      style={{ opacity }}
      className={`inline-block mr-[0.24em] ${
        isMutedTone ? 'text-ink-subtle' : 'text-ink'
      }`}
    >
      {word}
    </m.span>
  );
};

interface ScrubbedHeadlineProps {
  leadText: string;
  mutedText?: string;
  className?: string;
}

/**
 * Editorial bold two-tone display headline (black + muted grey) that scrubs
 * word-by-word on scroll without React state updates.
 */
export const ScrubbedHeadline: React.FC<ScrubbedHeadlineProps> = ({
  leadText,
  mutedText = '',
  className = '',
}) => {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 90%', 'end 52%'],
  });

  const leadWords = leadText.trim().split(/\s+/).filter(Boolean);
  const mutedWords = mutedText.trim().split(/\s+/).filter(Boolean);
  const allWords = [
    ...leadWords.map((word) => ({ word, isMutedTone: false })),
    ...mutedWords.map((word) => ({ word, isMutedTone: true })),
  ];

  if (prefersReduced) {
    return (
      <h2
        className={`font-display font-extrabold tracking-[-0.04em] leading-[0.98] uppercase ${className}`}
      >
        <span className="text-ink">{leadText} </span>
        {mutedText && <span className="text-ink-subtle">{mutedText}</span>}
      </h2>
    );
  }

  const total = Math.max(allWords.length, 1);

  return (
    <h2
      ref={containerRef}
      className={`font-display font-extrabold tracking-[-0.04em] leading-[0.98] uppercase ${className}`}
    >
      {allWords.map((item, idx) => {
        const start = idx / total;
        const end = Math.min(1, start + 1 / total);
        return (
          <ScrubbedWord
            key={`${item.word}-${idx}`}
            word={item.word}
            progress={scrollYProgress}
            range={[start * 0.82, Math.max(start * 0.82 + 0.14, end)]}
            isMutedTone={item.isMutedTone}
          />
        );
      })}
    </h2>
  );
};

interface MagneticWrapperProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export const MagneticWrapper: React.FC<MagneticWrapperProps> = ({
  children,
  strength = 0.2,
  className = 'inline-block',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 280, damping: 20, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={className}
    >
      {children}
    </m.div>
  );
};

interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  cursorLabel?: string;
}

export const SpotlightSurface: React.FC<SpotlightSurfaceProps> = ({
  children,
  className = '',
  onClick,
  cursorLabel,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, var(--color-spotlight), transparent 62%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      data-cursor={cursorLabel}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => !prefersReduced && spotlightOpacity.set(1)}
      onPointerLeave={() => spotlightOpacity.set(0)}
      className={`relative overflow-hidden rounded-3xl bg-white border border-black/[0.08] transition-colors duration-300 hover:border-primary/45 ${className}`}
    >
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: prefersReduced ? 0 : spotlightOpacity,
          background,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  suffix = '',
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = usePrefersReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    if (!isInView) return;

    setDisplay(0);
    const controls = animate(0, value, {
      duration: 1.05,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, value, prefersReduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
};

interface VelocityMarqueeProps {
  items: string[];
  label?: string;
}

export const VelocityMarquee: React.FC<VelocityMarqueeProps> = ({
  items,
  label = 'Built with',
}) => {
  const prefersReduced = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const directionRef = useRef(1);
  const progressRef = useRef(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 350,
  });

  useEffect(() => {
    if (prefersReduced) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const vel = smoothVelocity.get();
      if (vel < -25) {
        directionRef.current = -1;
      } else if (vel > 25) {
        directionRef.current = 1;
      }

      if (!isHoveredRef.current && trackRef.current) {
        const baseSpeed = 3.2;
        const boost = Math.min(Math.abs(vel) * 0.011, 8.5);
        progressRef.current += directionRef.current * (baseSpeed + boost) * dt;

        if (progressRef.current >= 50) progressRef.current -= 50;
        if (progressRef.current < 0) progressRef.current += 50;

        trackRef.current.style.transform = `translate3d(-${progressRef.current}%, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced, smoothVelocity]);

  return (
    <div className="border-y border-black/[0.08] bg-white">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12 flex items-center gap-6">
        <span className="hidden sm:inline-block shrink-0 py-5 pr-6 border-r border-black/[0.08] font-mono text-[11px] uppercase tracking-[0.2em] text-ink-subtle">
          {label}
        </span>

        {prefersReduced ? (
          <div className="flex-1 py-4 flex flex-wrap items-center justify-center sm:justify-start gap-x-8 gap-y-2">
            {items.map((item) => (
              <span
                key={item}
                className="font-display text-sm sm:text-base font-bold tracking-tight text-ink-muted"
              >
                {item}
              </span>
            ))}
          </div>
        ) : (
          <div
            className="flex-1 py-4 overflow-hidden select-none"
            onMouseEnter={() => {
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
            }}
          >
            <div ref={trackRef} className="flex w-max whitespace-nowrap will-change-transform">
              {[...items, ...items, ...items, ...items].map((item, idx) => (
                <div key={idx} className="flex items-center gap-8 pr-8">
                  <span className="font-display text-base sm:text-lg font-bold tracking-tight text-ink/85">
                    {item}
                  </span>
                  <span className="text-primary text-xs font-mono" aria-hidden="true">
                    +
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
