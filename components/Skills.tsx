import React, { useRef, useEffect, useState } from 'react';
import Section from './Section';

const SKILLS = {
  "Technical Skills": [
    "Flutter", "Dart", "Python", "Django", "HTML", "CSS", "JavaScript", 
    "Sqflite", "Bloc", "Provider", "GetX", "REST API's", "Firebase", 
    "Git", "GitHub", "Postman", "Figma", "Payment Integration"
  ],
  "Other Skills": [
    "Teamwork", "Time Management", "Leadership", "Listening", 
    "Multitasking", "Adaptability", "Strong Communication"
  ],
  "Languages": [
    "English (Fluent)", "Malayalam (Fluent)", "Hindi (Basic)", "Tamil (Conversational)"
  ]
};

const SkillCategory: React.FC<{ title: string; skills: string[] }> = ({ title, skills }) => {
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
      className={`mb-8 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <h3 className="text-xl font-semibold text-slate-900 mb-4">{title}</h3>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <span key={index} className="bg-blue-50 text-blue-700 text-sm font-medium px-4 py-2 rounded-full border border-blue-200/50 shadow-sm hover:shadow-md hover:shadow-blue-500/20 transform hover:scale-105 transition-all duration-300">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

const Skills: React.FC = () => {
  return (
    <Section title="Skills">
      <div className="max-w-4xl">
        {Object.entries(SKILLS).map(([category, skills], index) => (
          <div 
            key={category} 
            className="transition-all duration-500"
            style={{ transitionDelay: `${index * 100}ms`}}
          >
            <SkillCategory title={category} skills={skills} />
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;