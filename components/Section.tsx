import React from 'react';
import { RevealBlock } from './MotionPrimitives';

interface SectionProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, subtitle, children }) => {
  return (
    <section className="relative">
      <RevealBlock direction="up" delay={0}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12 pb-5 border-b border-ink/[0.09]">
          <h2 className="text-3xl md:text-4xl font-extrabold font-display tracking-tight text-ink">
            {title}<span className="text-primary">.</span>
          </h2>
          {subtitle && (
            <p className="text-sm text-ink-muted max-w-md leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </RevealBlock>
      {children}
    </section>
  );
};

export default Section;