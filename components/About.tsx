
import React, { useRef, useEffect, useState } from 'react';
import Section from './Section';

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isImageOpen, setIsImageOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // CHANGED: Use a relative path. The file must be in your project's 'public' folder.
  const PROFILE_IMG = "/profile.jpg";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    return () => {
      if (contentRef.current) {
        observer.unobserve(contentRef.current);
      }
    };
  }, []);

  return (
    <Section title="About Me">
      <div 
        ref={contentRef}
        className={`flex flex-col md:flex-row items-center md:items-start gap-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        {/* Profile Image Section */}
        <div className="w-full md:w-1/3 flex justify-center md:justify-start">
            <div 
                className="relative group w-64 h-80 cursor-pointer"
                onClick={() => setIsImageOpen(true)}
            >
                {/* Decorative background elements */}
                <div className="absolute inset-0 bg-blue-600 rounded-2xl rotate-6 opacity-20 group-hover:rotate-12 transition-transform duration-300"></div>
                <div className="absolute inset-0 bg-slate-800 rounded-2xl -rotate-6 opacity-10 group-hover:-rotate-12 transition-transform duration-300"></div>
                
                {/* Main Image Container */}
                <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-xl ring-1 ring-slate-100 bg-slate-50">
                    <img 
                        src={PROFILE_IMG} 
                        alt="Bijin B" 
                        onError={(e) => {
                            // Fallback if the user hasn't uploaded the image yet
                            e.currentTarget.src = "https://ui-avatars.com/api/?name=Bijin+B&background=3B82F6&color=fff&size=512";
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-300 flex items-center justify-center">
                        <div className="bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-bold px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                            View Photo
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Text Content */}
        <div className="w-full md:w-2/3 text-slate-800 text-lg leading-relaxed space-y-6">
          <p>
            Hello! I'm Bijin, a passionate and results-driven Flutter Developer
            with a love for creating beautiful, high-performance mobile applications.
            My journey into mobile development began with curiosity and has grown
            into a career where I build seamless cross-platform experiences using
            Flutter.
          </p>

          <p>
            With hands-on experience in Dart and Flutter, I’m proficient in state
            management tools like Bloc and Provider, integrating RESTful APIs, and
            developing dynamic, scalable architecture. My projects—from "PetCare
            and Rescue" to a real-time chat app—have strengthened my ability to
            deliver maintainable, production-ready features.
          </p>

          <p>
            I also bring backend experience through building "Saint Connect" with
            Python and Django, a skill that helps me understand full-stack workflows
            and build better, more cohesive applications.
          </p>

          <p>
            I thrive on collaboration, writing clean code, and turning complex ideas
            into elegant solutions. I’m always eager to learn, grow, and contribute
            to impactful projects.
          </p>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isImageOpen && (
        <div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setIsImageOpen(false)}
        >
            <div className="relative max-w-4xl max-h-[90vh] w-full flex items-center justify-center">
                <img 
                    src={PROFILE_IMG} 
                    alt="Bijin B Profile" 
                    onError={(e) => {
                         e.currentTarget.src = "https://ui-avatars.com/api/?name=Bijin+B&background=3B82F6&color=fff&size=512";
                    }}
                    className="max-w-full max-h-[85vh] rounded-lg shadow-2xl animate-in zoom-in-95 duration-300 object-contain"
                    onClick={(e) => e.stopPropagation()}
                />
                
                {/* Close Button */}
                <button 
                    className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors"
                    onClick={() => setIsImageOpen(false)}
                    aria-label="Close modal"
                >
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
      )}
    </Section>
  );
};

export default About;
