import React, { useState } from 'react';
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons';
import { generateResumePDF } from './resumeUtils';
import { MagneticWrapper, RevealBlock } from './MotionPrimitives';
import heroStudioImg from '../src/assets/images/hero_ivory_copper_studio_1795718738342.jpg';

interface HeroProps {
  onOpenResume: () => void;
}

const HERO_METRICS = [
  { value: '1+ Year', label: 'Flutter & Mobile Craft' },
  { value: '3+ Apps', label: 'Android & iOS Shipped' },
  { value: '20% Faster', label: 'App Load & Runtime Gains' },
  { value: '10+ APIs', label: 'REST, Firebase & Dio Sync' },
];

const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="pt-28 md:pt-36 pb-8 md:pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Typographic Hierarchy & Primary Actions */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-7">
          <RevealBlock delay={40} direction="up">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
              Flutter Engineer · Cross-Platform Mobile Systems
            </p>
          </RevealBlock>

          <RevealBlock delay={110} direction="up">
            <h1
              className="font-display font-extrabold tracking-tight text-ink leading-[1.03]"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.35rem)',
                textWrap: 'balance',
              }}
            >
              Building Fluid <br className="hidden sm:block" />
              <span className="text-primary">Mobile Ecosystems</span> <br className="hidden sm:block" />
              with Flutter.
            </h1>
          </RevealBlock>

          <RevealBlock delay={180} direction="up">
            <p className="max-w-xl text-base md:text-lg leading-relaxed text-ink-muted">
              I&apos;m <span className="text-ink font-semibold">Bijin B</span>—an MCA graduate and mobile engineer in Kochi crafting responsive Android and iOS applications with Dart, Clean Architecture, Bloc, GetX, Riverpod, Firebase, and Kotlin.
            </p>
          </RevealBlock>

          <RevealBlock delay={250} direction="up">
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="px-6 py-3.5 bg-primary text-[#FFFBF7] font-semibold text-sm rounded-xl hover:bg-secondary transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                >
                  View Digital Resume
                </button>
              </MagneticWrapper>

              <MagneticWrapper strength={0.16}>
                <button
                  type="button"
                  onClick={generateResumePDF}
                  className="px-6 py-3.5 bg-ivory-surface border border-ink/[0.12] text-ink font-semibold text-sm rounded-xl hover:border-primary/60 hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Download PDF CV
                </button>
              </MagneticWrapper>
            </div>
          </RevealBlock>

          <RevealBlock delay={310} direction="up">
            <div className="flex items-center gap-6 pt-2">
              {[
                { icon: GitHubIcon, url: 'https://github.com/biiijn', label: 'GitHub' },
                { icon: LinkedInIcon, url: 'https://www.linkedin.com/in/bijin-b-', label: 'LinkedIn' },
                { icon: MailIcon, url: 'mailto:bijinbiju968@gmail.com', label: 'Email' },
                { icon: PhoneIcon, url: 'tel:8590637798', label: 'Phone' },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="text-ink-subtle hover:text-primary hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  <item.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </RevealBlock>
        </div>

        {/* Right Column: Matched-Height Studio Device Showcase */}
        <div className="lg:col-span-5">
          <RevealBlock delay={160} direction="right" className="h-full">
            <div className="group relative h-full min-h-[320px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-ivory-surface border border-ink/[0.1]">
              {!imgFailed ? (
                <img
                  src={heroStudioImg}
                  alt="Warm ivory and burnt copper studio mobile interface showcase"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-ivory-surface via-ivory-elevated to-ivory text-center">
                  <svg className="w-12 h-12 text-primary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <p className="font-display font-bold text-ink">Flutter Studio Showcase</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C1613]/85 via-[#1C1613]/20 to-transparent pointer-events-none"
              />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display font-bold text-base text-[#FAF7F2]">
                  Native-Speed Mobile Craft
                </p>
                <p className="text-xs font-mono text-[#E7DDD0] mt-1">
                  Flutter 3 · Dart · Clean Architecture
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>

      {/* Full-Width 4-Column Metric Strip */}
      <RevealBlock delay={340} direction="up">
        <div className="mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 border border-ink/[0.09] rounded-2xl bg-ivory-surface divide-y lg:divide-y-0 lg:divide-x divide-ink/[0.09]">
          {HERO_METRICS.map((metric, index) => (
            <div key={index} className="px-6 py-5 flex flex-col justify-between gap-1">
              <span className="font-mono tabular-nums text-lg md:text-xl font-semibold text-ink">
                {metric.value}
              </span>
              <span className="text-xs text-ink-muted">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </RevealBlock>
    </section>
  );
};

export default Hero;