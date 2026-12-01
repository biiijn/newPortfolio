import React from 'react';
import Section from './Section';
import { RevealBlock, SpotlightSurface } from './MotionPrimitives';

const SKILL_GROUPS = [
  {
    index: '01',
    category: 'Mobile & Architecture',
    items: [
      'Flutter & Dart',
      'Cross-Platform (Android & iOS)',
      'Kotlin (Native Android)',
      'Clean Architecture & MVVM',
      'Dependency Injection',
      'Performance Optimization',
    ],
  },
  {
    index: '02',
    category: 'State & Integrations',
    items: [
      'Bloc & Cubit',
      'GetX',
      'Provider & Riverpod',
      'RESTful APIs & Dio',
      'Firebase',
      'JSON Parsing',
    ],
  },
  {
    index: '03',
    category: 'Storage & Tooling',
    items: [
      'Sqflite & SQL',
      'SharedPreferences',
      'Android Studio',
      'Git & GitHub',
      'Postman',
      'Figma',
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <Section
      title="Technical Skills"
      subtitle="Core frameworks, state management architectures, and backend systems used in production."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SKILL_GROUPS.map((group, idx) => (
          <RevealBlock key={group.index} delay={idx * 90} direction="up" className="h-full">
            <SpotlightSurface className="h-full p-7 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-6">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-primary font-semibold">
                    {group.index}
                  </span>
                </div>

                <ul className="divide-y divide-ink/[0.08]">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="py-3 text-sm text-ink-muted font-medium flex items-center justify-between transition-all duration-200 hover:text-primary hover:translate-x-1"
                    >
                      <span>{skill}</span>
                      <span className="text-ink-subtle/60 font-mono text-xs" aria-hidden="true">
                        —
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightSurface>
          </RevealBlock>
        ))}
      </div>
    </Section>
  );
};

export default Skills;