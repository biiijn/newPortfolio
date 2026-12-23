import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { LazyMotion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import {
  LenisController,
  scrollToTarget,
  usePrefersReducedMotion,
  VelocityMarquee,
} from './components/MotionPrimitives';
import Preloader from './components/Preloader';

const loadMotionFeatures = () =>
  import('./src/motionFeatures').then((mod) => mod.default);

const CustomCursor = lazy(() => import('./components/CustomCursor'));
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Education = lazy(() => import('./components/Education'));
const Contact = lazy(() => import('./components/Contact'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

const BUILT_WITH_TECH = [
  'Flutter',
  'Dart',
  'Kotlin',
  'Firebase',
  'Dio',
  'Bloc',
  'GetX',
  'Riverpod',
];

const SectionFallback: React.FC = () => (
  <div
    className="h-44 rounded-3xl bg-white border border-black/[0.06] animate-pulse"
    aria-hidden="true"
  />
);

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showResume, setShowResume] = useState(false);
  const [hasLoadedResume, setHasLoadedResume] = useState(false);
  const [isContactVisible, setIsContactVisible] = useState(false);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  const openResume = () => {
    setHasLoadedResume(true);
    setShowResume(true);
  };

  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    skills: useRef<HTMLDivElement>(null),
    experience: useRef<HTMLDivElement>(null),
    education: useRef<HTMLDivElement>(null),
  };

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsDesktopPointer(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktopPointer(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'contact-wrap' ? 'contact' : entry.target.id);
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
    if (contactRef.current) {
      observer.observe(contactRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const contactEl = contactRef.current;
    if (!contactEl) return;

    const contactObserver = new IntersectionObserver(
      ([entry]) => {
        setIsContactVisible(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );

    contactObserver.observe(contactEl);
    return () => contactObserver.disconnect();
  }, []);

  return (
    <LazyMotion features={loadMotionFeatures}>
      <LenisController />
      <Preloader />
      {isDesktopPointer && !prefersReduced && (
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>
      )}

      <div className="relative min-h-screen bg-paper text-ink selection:bg-primary selection:text-white">
        <Header
          activeSection={activeSection}
          onOpenResume={openResume}
        />

        <main className="relative z-10">
          <div ref={sectionRefs.home} id="home">
            <Hero onOpenResume={openResume} />
          </div>

          <VelocityMarquee items={BUILT_WITH_TECH} label="Built with" />

          <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20 md:space-y-28 py-16 md:py-24">
            <div id="about" ref={sectionRefs.about} className="scroll-mt-24">
              <Suspense fallback={<SectionFallback />}>
                <About />
              </Suspense>
            </div>

            <div id="projects" ref={sectionRefs.projects} className="scroll-mt-24">
              <Suspense fallback={<SectionFallback />}>
                <Projects />
              </Suspense>
            </div>

            <div id="skills" ref={sectionRefs.skills} className="scroll-mt-24">
              <Suspense fallback={<SectionFallback />}>
                <Skills />
              </Suspense>
            </div>

            <div id="experience" ref={sectionRefs.experience} className="scroll-mt-24">
              <Suspense fallback={<SectionFallback />}>
                <Experience />
              </Suspense>
            </div>

            <div id="education" ref={sectionRefs.education} className="scroll-mt-24">
              <Suspense fallback={<SectionFallback />}>
                <Education />
              </Suspense>
            </div>
          </div>

          <div id="contact-wrap" ref={contactRef}>
            <Suspense fallback={<SectionFallback />}>
              <Contact />
            </Suspense>
          </div>
        </main>

        {/* Mobile Bottom-Right Sticky "Let's talk" Pill */}
        {!isContactVisible && (
          <button
            type="button"
            onClick={() => scrollToTarget('contact', prefersReduced)}
            className="md:hidden fixed bottom-4 right-4 z-[80] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-cardDark text-white text-xs font-semibold shadow-lg hover:bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
          >
            <span>Let&apos;s talk</span>
            <span aria-hidden="true" className="text-primary">→</span>
          </button>
        )}

        <Suspense fallback={null}>
          {hasLoadedResume && (
            <ResumeModal isOpen={showResume} onClose={() => setShowResume(false)} />
          )}
        </Suspense>
      </div>
    </LazyMotion>
  );
};

export default App;