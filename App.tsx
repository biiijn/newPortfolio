import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';

const MARQUEE_ITEMS = [
  'Flutter Engineering',
  'Clean Architecture & MVVM',
  'Bloc · GetX · Riverpod',
  'RESTful APIs & Dio',
  'Firebase & Sqflite',
  'Kotlin & Native Android',
];

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showResume, setShowResume] = useState(false);

  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    skills: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    experience: useRef<HTMLDivElement>(null),
    education: useRef<HTMLDivElement>(null),
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -65% 0px' }
    );

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-ivory text-ink selection:bg-primary selection:text-[#FFFBF7]">
      {/* Subtle Warm Copper Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div
          className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full opacity-[0.06]"
          style={{
            background: 'radial-gradient(circle, #B84A24 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-48 -right-40 w-[620px] h-[620px] rounded-full opacity-[0.05]"
          style={{
            background: 'radial-gradient(circle, #D96B43 0%, transparent 70%)',
          }}
        />
      </div>

      <Header
        activeSection={activeSection}
        onOpenResume={() => setShowResume(true)}
      />

      <main className="relative z-10">
        <div
          id="home"
          ref={sectionRefs.home}
          className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12"
        >
          <Hero onOpenResume={() => setShowResume(true)} />
        </div>

        {/* Editorial Marquee Ribbon Divider */}
        <div className="border-y border-ink/[0.08] bg-ivory-surface/75 py-4 overflow-hidden my-8 md:my-14">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={idx} className="flex items-center gap-10">
                <span className="text-xs font-mono uppercase tracking-[0.22em] text-ink-muted">
                  {item}
                </span>
                <span className="text-primary text-xs" aria-hidden="true">
                  /
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20 md:space-y-28 pb-16 md:pb-24 pt-6">
          <div id="about" ref={sectionRefs.about} className="scroll-mt-24">
            <About />
          </div>

          <div id="skills" ref={sectionRefs.skills} className="scroll-mt-24">
            <Skills />
          </div>

          <div id="projects" ref={sectionRefs.projects} className="scroll-mt-24">
            <Projects />
          </div>

          <div id="experience" ref={sectionRefs.experience} className="scroll-mt-24">
            <Experience />
          </div>

          <div id="education" ref={sectionRefs.education} className="scroll-mt-24">
            <Education />
          </div>
        </div>

        <Contact />
      </main>

      <ResumeModal isOpen={showResume} onClose={() => setShowResume(false)} />
    </div>
  );
};

export default App;