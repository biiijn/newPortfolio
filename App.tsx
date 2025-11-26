import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  
  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    skills: useRef<HTMLDivElement>(null),
    experience: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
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
      { rootMargin: '-30% 0px -70% 0px' }
    );

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      Object.values(sectionRefs).forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  return (
    <div className="relative">
      <div className="absolute top-0 left-0 h-full w-full bg-slate-50 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.05),rgba(255,255,255,0))]"></div>
      <Header activeSection={activeSection} />
      <main className="px-6 sm:px-12 md:px-20 lg:px-28 xl:px-48 max-w-screen-xl mx-auto">
        <div id="home" ref={sectionRefs.home}>
          <Hero />
        </div>
        <div id="about" ref={sectionRefs.about} className="scroll-mt-16">
          <About />
        </div>
        <div id="skills" ref={sectionRefs.skills} className="scroll-mt-16">
          <Skills />
        </div>
        <div id="experience" ref={sectionRefs.experience} className="scroll-mt-16">
          <Experience />
        </div>
        <div id="projects" ref={sectionRefs.projects} className="scroll-mt-16">
          <Projects />
        </div>
        <div id="education" ref={sectionRefs.education} className="scroll-mt-16">
          <Education />
        </div>
        <Contact />
      </main>
    </div>
  );
};

export default App;