import React, { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Section from './Section';
import { EDITORIAL_EASE, RevealBlock, SpotlightSurface } from './MotionPrimitives';

const experiences = [
  {
    role: 'Junior Flutter Developer',
    company: 'Global Health Opinion Inc, Kochi',
    period: 'September 2025 – Present',
    description: [
      'Designed, developed, and maintained 3+ cross-platform (Android & iOS) Flutter applications, improving app performance by 20% and reducing screen load time.',
      'Integrated 10+ RESTful APIs and third-party libraries (Firebase, Dio) using Bloc/GetX state management, enabling reliable real-time data synchronization.',
    ],
    tech: ['Flutter', 'Dart', 'Bloc', 'GetX', 'Dio', 'Figma', 'Git', 'Firebase'],
  },
  {
    role: 'Flutter Developer — Intern',
    company: 'Luminar Techno Lab Kochi',
    period: 'February 2025 – July 2025',
    description: [
      'Built multiple responsive UI screens using Flutter, integrated REST APIs, and handled JSON data parsing.',
    ],
    tech: ['Bloc', 'Provider', 'Riverpod', 'REST APIs', 'Firebase', 'Sqflite'],
  },
];

const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 55%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section
      tag="CAREER TIMELINE"
      leadHeadline="PROFESSIONAL"
      mutedHeadline="EXPERIENCE"
      subtitle="Hands-on engineering roles shipping production Android and iOS software."
    >
      <div ref={timelineRef} className="relative pl-6 sm:pl-10 space-y-8">
        <div
          aria-hidden="true"
          className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] bg-black/[0.09] rounded-full"
        />

        <m.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { scaleY: lineScaleY }}
          transition={{ ease: EDITORIAL_EASE }}
          className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] bg-primary origin-top rounded-full"
        />

        {experiences.map((exp, index) => (
          <div key={exp.role} className="relative">
            <m.span
              aria-hidden="true"
              initial={prefersReduced ? undefined : { scale: 0, opacity: 0 }}
              whileInView={prefersReduced ? undefined : { scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.45,
                delay: index * 0.14,
                ease: EDITORIAL_EASE,
              }}
              className="absolute -left-[21px] sm:-left-[31px] top-7 w-3.5 h-3.5 rounded-full bg-paper border-2 border-primary"
            />

            <RevealBlock delay={index * 130} direction="up">
              <SpotlightSurface className="p-6 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4 space-y-1.5">
                    <span className="font-mono tabular-nums text-xs text-primary font-semibold uppercase tracking-wider block">
                      {exp.period}
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-ink-muted">
                      {exp.company}
                    </p>
                  </div>

                  <div className="lg:col-span-8 space-y-5">
                    <ul className="space-y-2.5 text-sm md:text-base text-ink-muted leading-relaxed">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-primary font-mono text-xs mt-1.5" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="pt-4 border-t border-black/[0.08] font-mono text-xs text-ink-subtle">
                      {exp.tech.join('  ·  ')}
                    </p>
                  </div>
                </div>
              </SpotlightSurface>
            </RevealBlock>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;