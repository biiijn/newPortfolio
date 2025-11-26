import React, { useRef, useEffect, useState } from 'react';
import Section from './Section';

const experiences = [
  {
    role: "Flutter Developer - Intern",
    company: "Global Health Opinion Inc",
    period: "November 2023 - Present",
    description: [
      "Developed and maintained Flutter-based enterprise mobile applications for Android and iOS.",
      "Integrated RESTful APIs with backend services for seamless data exchange."
    ],
    tech: ["Flutter", "Dart", "Bloc", "GetX", "Dio", "Figma", "Git"]
  },
  {
    role: "Flutter Developer - Intern",
    company: "Luminar TechnoLab Kochi, WA",
    period: "February 2023 - July 2023",
    description: [
      "Completed a six month training on flutter development.",
      "Hands-on experience with state management solutions like Bloc, Provider, and Riverpod."
    ],
    tech: ["Bloc", "Provider", "Riverpod", "REST APIs", "Firebase", "SQflite"]
  }
];

const ExperienceItem: React.FC<typeof experiences[0]> = ({ role, company, period, description, tech }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setIsVisible(true);
              observer.unobserve(entry.target);
            }
          }, { threshold: 0.1 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => {
          if (ref.current) observer.unobserve(ref.current);
        };
    }, []);

    return (
      <div 
        ref={ref}
        className={`relative pl-8 sm:pl-12 py-6 group transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
      >
        <div className="absolute top-5 left-0 h-full w-0.5 bg-slate-200"></div>
        <div className="absolute top-5 left-[-4px] sm:left-[-5px] w-3 h-3 bg-blue-500 rounded-full ring-4 ring-slate-50 group-hover:ring-blue-500/20 transition-all duration-300"></div>
        
        <div className="mb-2">
          <h3 className="text-xl font-bold text-slate-900">{role} @ {company}</h3>
          <p className="text-sm text-slate-500">{period}</p>
        </div>
        
        <ul className="list-disc list-inside text-slate-800 space-y-1 mb-4">
          {description.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
        
        <div className="flex flex-wrap gap-2">
          {tech.map((item, index) => (
            <span key={index} className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full border border-blue-200/50">{item}</span>
          ))}
        </div>
      </div>
    );
};


const Experience: React.FC = () => {
  return (
    <Section title="Experience">
      <div className="relative">
        {experiences.map((exp, index) => (
          <ExperienceItem key={index} {...exp} />
        ))}
      </div>
    </section>
  );
};

export default Experience;