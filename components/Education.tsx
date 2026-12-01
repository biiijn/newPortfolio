import React from 'react';
import Section from './Section';
import { RevealBlock, SpotlightSurface } from './MotionPrimitives';

const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Computer Science — Mar Athanasios College for Advanced Studies, Thiruvalla',
    university: 'MG University',
    period: '2023 – 2025',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Computer Science — SAS SNDP Yogam College, Konni, Pathanamthitta',
    university: 'MG University',
    period: '2020 – 2023',
  },
];

const Education: React.FC = () => {
  return (
    <Section
      title="Education"
      subtitle="Academic grounding in computer science, software engineering, and systems design."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {education.map((edu, index) => (
          <RevealBlock key={index} delay={index * 100} direction="up" className="h-full">
            <SpotlightSurface className="h-full p-7 md:p-8 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <span className="font-mono tabular-nums text-xs text-primary font-medium block">
                  {edu.period}
                </span>
                <h3 className="font-display text-xl font-bold text-ink">
                  {edu.degree}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {edu.institution}
                </p>
              </div>
              <p className="pt-4 border-t border-ink/[0.08] text-xs font-mono text-ink-subtle">
                {edu.university}
              </p>
            </SpotlightSurface>
          </RevealBlock>
        ))}
      </div>
    </Section>
  );
};

export default Education;