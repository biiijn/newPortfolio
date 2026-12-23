import React from 'react';
import { RevealBlock, ScrubbedHeadline } from './MotionPrimitives';

interface SectionProps {
  tag: string;
  leadHeadline: string;
  mutedHeadline?: string;
  subtitle?: string;
  tone?: 'default' | 'tinted';
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({
  tag,
  leadHeadline,
  mutedHeadline,
  subtitle,
  tone = 'default',
  children,
}) => {
  return (
    <section
      className={
        tone === 'tinted'
          ? 'relative rounded-[32px] bg-paper-tint border border-primary/15 px-5 py-10 sm:px-8 sm:py-14 md:px-12 md:py-16'
          : 'relative'
      }
    >
      <div className="mb-10 md:mb-14 space-y-5">
        <RevealBlock direction="up" delay={0}>
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white border border-black/[0.08] font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            {tag}
          </span>
        </RevealBlock>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-black/[0.08]">
          <ScrubbedHeadline
            leadText={leadHeadline}
            mutedText={mutedHeadline}
            className="text-3xl sm:text-5xl lg:text-[3.5rem] max-w-4xl"
          />
          {subtitle && (
            <RevealBlock direction="up" delay={80} className="lg:max-w-sm shrink-0">
              <p className="text-sm md:text-base text-ink-muted leading-relaxed">
                {subtitle}
              </p>
            </RevealBlock>
          )}
        </div>
      </div>

      {children}
    </section>
  );
};

export default Section;