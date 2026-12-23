import React from 'react';
import { m } from 'motion/react';
import Section from './Section';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  RevealBlock,
  usePrefersReducedMotion,
} from './MotionPrimitives';
import ProfilePortrait from './ProfilePortrait';

const METRICS = [
  {
    label: 'Experience',
    value: 1,
    suffix: '+ Year',
    caption: 'Shipping cross-platform production Flutter software.',
    tilt: -1.8,
  },
  {
    label: 'Delivered',
    value: 3,
    suffix: '+ Apps',
    caption: 'Android & iOS mobile apps built and maintained.',
    tilt: 1.5,
  },
  {
    label: 'Speed Gains',
    value: 20,
    suffix: '% Faster',
    caption: 'Improved runtime responsiveness & screen load time.',
    tilt: -1.4,
  },
  {
    label: 'Integrations',
    value: 10,
    suffix: '+ APIs',
    caption: 'RESTful APIs, Firebase & Dio real-time data sync.',
    tilt: 1.8,
  },
];

const INFO_ITEMS = [
  { label: 'Location', val: 'Kochi, Kerala' },
  { label: 'Education', val: 'MCA Graduate (2025)' },
  { label: 'Email', val: 'bijinbiju968@gmail.com' },
  { label: 'Phone', val: '+91 8590637798' },
];

const About: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <Section
      tag="BETTER DIGITAL JOURNEYS"
      leadHeadline="MY IMPACT THROUGH"
      mutedHeadline="CLEAN MOBILE CODE"
      subtitle="Engineering resilient cross-platform Flutter apps from Figma architecture to production deployment."
    >
      <div className="space-y-12 md:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-4">
            <RevealBlock direction="left" delay={60}>
              <ProfilePortrait variant="about" />
            </RevealBlock>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <RevealBlock direction="up" delay={100}>
              <div className="space-y-5 text-ink-muted leading-relaxed text-base md:text-lg">
                <p>
                  I&apos;m a <span className="text-ink font-semibold">Flutter Developer</span> with hands-on experience designing, developing, and maintaining cross-platform Android and iOS mobile applications.
                </p>
                <p>
                  My engineering approach pairs <span className="text-primary font-semibold">Clean Architecture</span> and <span className="text-primary font-semibold">MVVM</span> with state management across Bloc, Cubit, GetX, Provider, and Riverpod, backed by RESTful APIs, Firebase, Dio, and Sqflite.
                </p>
                <p>
                  Alongside collaborating closely with UI/UX designers in Figma to build responsive production interfaces, I bring working knowledge of native Android development in <span className="text-ink font-semibold">Kotlin</span> and continuous performance tuning.
                </p>
              </div>
            </RevealBlock>

            <RevealBlock direction="up" delay={180}>
              <div className="pt-6 border-t border-black/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-6">
                {INFO_ITEMS.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <span className="text-[11px] font-mono text-ink-subtle uppercase tracking-wider">
                      {item.label}
                    </span>
                    <span className="text-ink font-semibold text-sm md:text-base tabular-nums">
                      {item.val}
                    </span>
                  </div>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>

        {/* 4 White Rounded Stat Cards Staggering with Slight Rotation Settling to 0 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {METRICS.map((metric, idx) => (
            <m.div
              key={metric.label}
              initial={
                prefersReduced
                  ? undefined
                  : { opacity: 0, y: 24, rotate: metric.tilt }
              }
              whileInView={
                prefersReduced
                  ? undefined
                  : { opacity: 1, y: 0, rotate: 0 }
              }
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className="rounded-3xl bg-white border border-black/[0.08] p-7 flex flex-col justify-between gap-6 shadow-[0_14px_30px_-24px_rgba(18,18,18,0.18)]"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-subtle">
                {metric.label}
              </span>

              <AnimatedCounter
                value={metric.value}
                suffix={metric.suffix}
                className="font-display text-4xl xl:text-[2.65rem] font-extrabold tracking-[-0.04em] text-ink"
              />

              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {metric.caption}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default About;