
import React, { useState, useEffect } from 'react';
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons';
import ResumeModal from './ResumeModal';
import { generateResumePDF } from './resumeUtils';

const Hero: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const [showResume, setShowResume] = useState(false);
  const textToType = "Flutter Developer";

  useEffect(() => {
    const typingInterval = setInterval(() => {
      setTypedText((prev) => {
        if (prev.length < textToType.length) {
          return textToType.substring(0, prev.length + 1);
        }
        clearInterval(typingInterval);
        return prev;
      });
    }, 150);
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center py-20 relative z-10">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight">
        Bijin B
      </h1>
      <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-semibold text-blue-500 tracking-wide min-h-[48px] sm:min-h-[56px]">
        {typedText}
        <span className="animate-ping text-slate-500">|</span>
      </h2>
      <p className="mt-6 max-w-xl text-lg text-slate-800">
        I build pixel-perfect, engaging, and accessible mobile applications for Android and iOS.
      </p>
      
      <div className="mt-8 flex flex-wrap gap-4 items-center">
        <button 
          onClick={() => setShowResume(true)}
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          View Resume
        </button>
        <button 
          onClick={generateResumePDF}
          className="inline-block bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          Download Resume
        </button>
      </div>

      <div className="mt-10 flex items-center space-x-6 text-slate-500">
        <a href="https://github.com/biiijn" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors duration-300">
          <GitHubIcon className="w-7 h-7" />
        </a>
        <a href="https://www.linkedin.com/in/bijin-b-" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors duration-300">
          <LinkedInIcon className="w-7 h-7" />
        </a>
        <a href="mailto:bijinbiju968@gmail.com" className="hover:text-blue-500 transition-colors duration-300">
          <MailIcon className="w-7 h-7" />
        </a>
        <a href="tel:8590637798" className="hover:text-blue-500 transition-colors duration-300">
          <PhoneIcon className="w-7 h-7" />
        </a>
      </div>

      <ResumeModal isOpen={showResume} onClose={() => setShowResume(false)} />
    </section>
  );
};

export default Hero;