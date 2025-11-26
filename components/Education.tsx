import React, { useRef, useEffect, useState } from 'react';
import Section from './Section';

const education = [
  {
    degree: "Master of Computer Application",
    institution: "Mar Athanasios College For Advanced Studies, Thiruvalla",
    university: "MG University",
    period: "2023 - 2025"
  },
  {
    degree: "Bachelor of Computer Application",
    institution: "SAS SNDP YOGAM COLLEGE KONNI, PATHANAMTHITTA",
    university: "MG University",
    period: "2020 - 2023"
  }
];

const EducationItem: React.FC<typeof education[0]> = ({ degree, institution, university, period }) => {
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
        className={`bg-white border border-slate-200 p-6 rounded-lg shadow-md hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-500 transform hover:scale-[1.02] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{degree}</h3>
            <p className="text-blue-500">{institution}</p>
            <p className="text-slate-500 text-sm">{university}</p>
          </div>
          <p className="text-slate-500 text-sm font-mono whitespace-nowrap">{period}</p>
        </div>
      </div>
    );
};

const Education: React.FC = () => {
  return (
    <Section title="Education">
      <div className="space-y-6 max-w-3xl">
        {education.map((edu, index) => (
          <EducationItem key={index} {...edu} />
        ))}
      </div>
    </Section>
  );
};

export default Education;