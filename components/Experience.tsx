import React from 'react';
import Section from './Section';
import { RevealBlock, SpotlightSurface } from './MotionPrimitives';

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
  return (
    <Section
      title="Experience"
      subtitle="Hands-on engineering roles shipping production Android and iOS software."
    >
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <RevealBlock key={index} delay={index * 110} direction="up">
            <SpotlightSurface className="p-6 md:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-4 space-y-1.5">
                  <span className="font-mono tabular-nums text-xs text-primary font-medium block">
                    {exp.period}
                  </span>
                  <h3 className="font-display text-xl font-bold text-ink">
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

                  <p className="pt-4 border-t border-ink/[0.08] font-mono text-xs text-ink-subtle">
                    {exp.tech.join('  ·  ')}
                  </p>
                </div>
              </div>
            </SpotlightSurface>
          </RevealBlock>
        ))}
      </div>
    </Section>
  );
};

export default Experience;