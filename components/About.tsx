import React, { useState } from 'react';
import Section from './Section';
import { RevealBlock } from './MotionPrimitives';
import profileImg from '../assets/profile.jpg';

const STATS = [
  { label: 'Location', val: 'Kochi, Kerala' },
  { label: 'Education', val: 'MCA Graduate (2025)' },
  { label: 'Email', val: 'bijinbiju968@gmail.com' },
  { label: 'Phone', val: '+91 8590637798' },
];

const About: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Section
      title="About Me"
      subtitle="Designing resilient mobile experiences from Figma blueprint to production deployment."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-4">
          <RevealBlock direction="left" delay={60}>
            <div className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-ivory-surface border border-ink/[0.1]">
              {!imgFailed ? (
                <img
                  src={profileImg}
                  alt="Bijin B — Flutter Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-ivory-surface to-ivory-elevated text-center">
                  <span className="font-display text-4xl font-extrabold text-primary mb-2">BB</span>
                  <span className="text-sm text-ink-muted">Bijin B · Flutter Developer</span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C1613]/40 via-transparent to-transparent pointer-events-none"
              />
            </div>
          </RevealBlock>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <RevealBlock direction="up" delay={120}>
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

          <RevealBlock direction="up" delay={200}>
            <div className="pt-6 border-t border-ink/[0.09] grid grid-cols-1 sm:grid-cols-2 gap-6">
              {STATS.map((stat, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="text-xs font-mono text-ink-subtle uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <span className="text-ink font-semibold text-sm md:text-base tabular-nums">
                    {stat.val}
                  </span>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </div>
    </Section>
  );
};

export default About;