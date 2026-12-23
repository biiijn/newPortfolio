import React from 'react';
import { m } from 'motion/react';
import Section from './Section';
import {
  EDITORIAL_EASE,
  MagneticWrapper,
  RevealBlock,
  SpotlightSurface,
  usePrefersReducedMotion,
} from './MotionPrimitives';

const SKILL_GROUPS = [
  {
    index: '01',
    category: 'Mobile & Architecture',
    summary: 'Cross-platform foundations and scalable app structure.',
    items: [
      'Flutter & Dart',
      'Android & iOS',
      'Kotlin (Native Android)',
      'Clean Architecture',
      'MVVM',
      'Dependency Injection',
      'Performance Tuning',
    ],
  },
  {
    index: '02',
    category: 'State & Integrations',
    summary: 'Predictable data streams, auth, and live sync.',
    items: [
      'Bloc & Cubit',
      'GetX',
      'Provider',
      'Riverpod',
      'RESTful APIs',
      'Dio',
      'Firebase',
      'JSON Parsing',
    ],
  },
  {
    index: '03',
    category: 'Storage & Tooling',
    summary: 'Offline-first persistence and design-to-code workflow.',
    items: [
      'Sqflite',
      'SQL',
      'SharedPreferences',
      'Android Studio',
      'Git & GitHub',
      'Postman',
      'Figma',
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.08,
    },
  },
};

const chipVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.42, ease: EDITORIAL_EASE },
  },
};

const Skills: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <Section
      tag="TECHNICAL STACK"
      leadHeadline="TOOLS & MOBILE"
      mutedHeadline="ARCHITECTURE"
      subtitle="Core frameworks, state management architectures, and backend systems used in production."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SKILL_GROUPS.map((group, idx) => (
          <RevealBlock key={group.index} delay={idx * 90} direction="up" className="h-full">
            <SpotlightSurface className="h-full p-7 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3 className="font-display text-xl font-bold text-ink tracking-tight">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-primary font-semibold">
                    {group.index}
                  </span>
                </div>
                <p className="text-xs text-ink-muted mb-6 leading-relaxed">
                  {group.summary}
                </p>

                <m.div
                  variants={prefersReduced ? undefined : containerVariants}
                  initial={prefersReduced ? undefined : 'hidden'}
                  whileInView={prefersReduced ? undefined : 'visible'}
                  viewport={{ once: true, amount: 0.2 }}
                  className="flex flex-wrap gap-2"
                >
                  {group.items.map((skill) => (
                    <m.div
                      key={skill}
                      variants={prefersReduced ? undefined : chipVariants}
                    >
                      <MagneticWrapper strength={0.14}>
                        <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-paper border border-black/[0.08] text-xs font-medium text-ink transition-colors duration-200 hover:border-primary/60 hover:text-primary">
                          {skill}
                        </span>
                      </MagneticWrapper>
                    </m.div>
                  ))}
                </m.div>
              </div>
            </SpotlightSurface>
          </RevealBlock>
        ))}
      </div>
    </Section>
  );
};

export default Skills;