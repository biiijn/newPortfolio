import React, { useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import {
  EDITORIAL_EASE,
  MagneticWrapper,
  MaskedHeadlineLine,
  scrollToTarget,
  usePrefersReducedMotion,
} from './MotionPrimitives';
import ProfilePortrait from './ProfilePortrait';
import { generateResumePDF } from './resumeUtils';
import { PROFILE_MEDIA } from '../src/data/profileManifest';

interface HeroProps {
  onOpenResume: () => void;
}

const GRID_CROSSHAIRS = [
  { top: '28%', left: '12.5%' },
  { top: '28%', left: '50%' },
  { top: '28%', left: '84%' },
  { top: '65%', left: '12.5%' },
  { top: '65%', left: '50%' },
  { top: '65%', left: '84%' },
];

const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Hero -> Paper shrink & corner-round transition on scroll
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const heroRadius = useTransform(scrollYProgress, [0, 1], [0, 38]);

  // Distinct parallax speeds across the 3-layer name/portrait sandwich + cards
  const backWordX = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);
  const frontNameY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const floatingCardY = useTransform(scrollYProgress, [0, 1], [0, -26]);

  return (
    <section ref={heroRef} className="relative bg-paper pb-4 sm:pb-6">
      <m.div
        style={
          prefersReduced
            ? undefined
            : {
                scale: heroScale,
                borderBottomLeftRadius: heroRadius,
                borderBottomRightRadius: heroRadius,
              }
        }
        className="relative min-h-[100svh] w-full overflow-hidden bg-gradient-to-br from-[#EE5A2C] via-[#E24E20] to-[#C63B12] text-white flex flex-col origin-top will-change-transform"
      >
        {/* Warm Radial Glow Behind Portrait Head/Shoulders for Seamless Blending */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 52% at 50% 56%, rgba(255, 146, 94, 0.34) 0%, rgba(238, 90, 44, 0.08) 55%, transparent 78%)',
          }}
        />

        {/* Faint White 1px Crosshair Grid + "+" Intersection Markers */}
        <m.div
          aria-hidden="true"
          initial={prefersReduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="pointer-events-none absolute inset-0"
        >
          <div className="hidden sm:block absolute inset-y-0 left-[12.5%] w-px bg-white/[0.13]" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-white/[0.13]" />
          <div className="hidden sm:block absolute inset-y-0 left-[84%] w-px bg-white/[0.13]" />
          <div className="absolute inset-x-0 top-[28%] h-px bg-white/[0.13]" />
          <div className="absolute inset-x-0 top-[65%] h-px bg-white/[0.13]" />

          {GRID_CROSSHAIRS.map((pos, idx) => (
            <span
              key={idx}
              style={{ top: pos.top, left: pos.left }}
              className="hidden sm:block absolute -translate-x-1/2 -translate-y-1/2 font-mono text-xs text-white/45 select-none"
            >
              +
            </span>
          ))}
        </m.div>

        {/* Unified Responsive Hero Stage: tight flex stack on mobile/tablet, full-bleed 3-layer poster on lg+ */}
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-[9%] xl:px-[11%] pt-24 sm:pt-28 lg:pt-24 pb-7 sm:pb-9 lg:pb-11 min-h-[100svh] flex flex-col justify-between gap-2 sm:gap-4 lg:gap-0">
          {/* 1. UPPER BAND: Left Intro Copy + Buttons (+ PRx.care Card on md+) */}
          <div className="relative z-20 flex flex-col md:flex-row md:items-start justify-between gap-5 lg:mt-[clamp(1.25rem,7vh,4.5rem)]">
            <m.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EDITORIAL_EASE }}
              className="max-w-[310px] md:max-w-[270px] space-y-3.5 sm:space-y-4"
            >
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.04em] leading-[1.48] text-white/95 drop-shadow-[0_2px_10px_rgba(120,28,4,0.3)]">
                I BUILD FAST, RELIABLE FLUTTER APPS FOR PRX.CARE HEALTHCARE &amp; REAL-TIME MOBILE SYSTEMS
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <MagneticWrapper strength={0.14}>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="px-3.5 py-1.5 rounded-full bg-white text-ink text-[11px] font-semibold hover:bg-white/90 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    View Resume
                  </button>
                </MagneticWrapper>
                <button
                  type="button"
                  onClick={generateResumePDF}
                  className="px-3.5 py-1.5 rounded-full bg-black/20 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold hover:bg-black/30 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Download CV
                </button>
              </div>
            </m.div>

            {/* Right Floating White Project Card */}
            <m.div
              style={prefersReduced ? undefined : { y: floatingCardY }}
              initial={prefersReduced ? undefined : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 185, damping: 22, delay: 0.32 }}
              className="hidden md:block shrink-0"
            >
              <button
                type="button"
                onClick={() => scrollToTarget('projects', prefersReduced)}
                data-cursor="view"
                className="group w-44 lg:w-48 text-left rounded-[4px] bg-white p-2 shadow-[0_24px_50px_-14px_rgba(18,18,18,0.42)] hover:-translate-y-1 transition-transform duration-300 ease-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#EE5A2C]">
                  <img
                    src="/images/projects/prx-care.webp"
                    alt="PRx.care Flutter Healthcare App preview"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-editorial"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#EE5A2C]/15 mix-blend-multiply"
                  />
                </div>
                <div className="px-0.5 pt-2 pb-0.5 flex items-center justify-between gap-2 text-ink">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider truncate">
                    <span className="text-primary" aria-hidden="true">✳</span>
                    <span>PRx.care</span>
                  </span>
                  <span className="text-[10px] font-medium text-ink-subtle shrink-0">
                    / Flutter
                  </span>
                </div>
              </button>
            </m.div>
          </div>

          {/* 2. PORTRAIT STAGE: tightly locked between intro and bottom title on mobile/tablet; full-bleed bottom-anchored on lg+ */}
          <div className="relative z-10 flex-1 flex items-end justify-center -mt-4 sm:-mt-8 md:-mt-12 -mb-14 sm:-mb-20 md:-mb-24 lg:static lg:flex-none lg:m-0">
            {/* Watermark "BIJIN" locked behind the portrait head at every breakpoint */}
            <m.div
              aria-hidden="true"
              style={prefersReduced ? undefined : { x: backWordX }}
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: EDITORIAL_EASE }}
              className="pointer-events-none select-none absolute inset-x-0 top-[6%] sm:top-[8%] lg:top-[2%] z-0 flex justify-center overflow-hidden"
            >
              <span className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.82] text-[28vw] sm:text-[24vw] lg:text-[23vw] text-white/[0.13] whitespace-nowrap">
                BIJIN
              </span>
            </m.div>

            {/* Unclipped Full-Head Portrait Blending Smoothly Into Orange Hero */}
            <div className="pointer-events-none relative z-10 w-full flex items-end justify-center lg:absolute lg:inset-x-0 lg:bottom-0">
              <m.div
                initial={prefersReduced ? undefined : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.16, ease: EDITORIAL_EASE }}
                className="pointer-events-none sm:pointer-events-auto relative shrink-0 w-[132%] max-w-[520px] aspect-[1700/1351] sm:w-[100%] sm:max-w-[660px] md:max-w-[740px] lg:aspect-auto lg:w-[60vw] lg:max-w-[820px] lg:h-[82svh] xl:max-w-[1020px] xl:h-[88svh]"
              >
                <ProfilePortrait
                  variant="hero"
                  priority
                  parallaxY={portraitY}
                  parallaxScale={portraitScale}
                />
              </m.div>
            </div>
          </div>

          {/* 3. BOTTOM BAND: Huge White "BIJIN B" Left + Dark "Let's Talk" Card Right */}
          <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 sm:gap-5">
            <m.div
              style={prefersReduced ? undefined : { y: frontNameY }}
              className="pointer-events-none select-none"
            >
              <p className="font-sans text-[11px] sm:text-xs font-medium tracking-wider text-white/95 mb-1">
                ©2026
              </p>
              <h1 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(3.15rem,14.5vw,5rem)] sm:text-[10.5vw] lg:text-[clamp(4.8rem,9vw,8.5rem)] text-white drop-shadow-[0_12px_30px_rgba(120,28,4,0.28)]">
                <MaskedHeadlineLine delay={0.14}>BIJIN B</MaskedHeadlineLine>
              </h1>
            </m.div>

            {/* Bottom-Right Dark "Let's Talk" Architectural Card */}
            <m.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 190, damping: 22, delay: 0.38 }}
              className="w-full sm:w-auto sm:self-end shrink-0"
            >
              <MagneticWrapper strength={0.12} className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => scrollToTarget('contact', prefersReduced)}
                  className="group relative w-full sm:w-auto flex items-center gap-3.5 p-2.5 pr-3 rounded-[4px] bg-cardDark text-white shadow-[0_24px_50px_-14px_rgba(18,18,18,0.58)] border border-white/10 hover:border-white/25 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:min-w-[258px]"
                >
                  <div className="w-12 h-14 sm:w-14 sm:h-16 rounded-[2px] overflow-hidden bg-gradient-to-br from-[#EE5A2C] to-[#D9461A] shrink-0">
                    <img
                      src={PROFILE_MEDIA.fallbackSrc}
                      alt="Bijin B"
                      width={56}
                      height={64}
                      className="w-full h-full object-cover object-[50%_24%]"
                    />
                  </div>

                  <div className="flex-1 text-left flex flex-col justify-between min-h-[52px] sm:min-h-[60px] py-0.5 pr-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-medium text-white/75">
                        Let&apos;s Talk
                      </span>
                      <span className="text-[10px] text-white/45" aria-hidden="true">
                        ✳
                      </span>
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold leading-tight text-white">
                        Bijin B
                      </p>
                      <p className="text-[11px] text-white/65">
                        Flutter Developer
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-[2px] bg-white text-ink flex items-center justify-center text-sm font-bold shrink-0 self-end group-hover:bg-primary group-hover:text-white transition-colors duration-200"
                  >
                    ↗
                  </span>
                </button>
              </MagneticWrapper>
            </m.div>
          </div>
        </div>
      </m.div>
    </section>
  );
};

export default Hero;