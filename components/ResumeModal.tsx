
import React from 'react';
import { generateResumePDF } from './resumeUtils';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-300">
        
        {/* Header / Controls */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="text-lg font-semibold text-slate-800">Resume Preview</h3>
          <div className="flex items-center gap-3">
             <button 
              onClick={generateResumePDF}
              className="hidden sm:inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF
            </button>
            <button 
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-200 rounded-full transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-8 sm:p-12 bg-white text-slate-900 font-serif leading-relaxed">
          {/* Resume Header */}
          <div className="text-center mb-8 border-b-2 border-slate-800 pb-6">
            <h1 className="text-4xl font-bold uppercase tracking-wide mb-2">Bijin B</h1>
            <h2 className="text-xl text-slate-700 font-medium mb-4">Flutter Developer</h2>
            <p className="text-sm text-slate-600 flex flex-wrap justify-center gap-x-4 gap-y-1">
              <span>Kochi</span>
              <span>•</span>
              <a href="mailto:bijinbiju968@gmail.com" className="hover:text-blue-600">bijinbiju968@gmail.com</a>
              <span>•</span>
              <a href="tel:8590637798" className="hover:text-blue-600">8590637798</a>
            </p>
            <div className="flex justify-center gap-4 mt-2 text-sm text-blue-600 font-medium">
               <a href="#" className="hover:underline">Portfolio</a>
               <a href="https://www.linkedin.com/in/bijin-b-" className="hover:underline">LinkedIn</a>
               <a href="https://github.com/biiijn" className="hover:underline">GitHub</a>
            </div>
          </div>

          {/* Career Objective */}
          <div className="mb-8">
            <h3 className="text-lg font-bold uppercase border-b border-slate-300 mb-3 pb-1">Career Objective</h3>
            <p className="text-sm text-justify">
              MCA graduate and results-driven Flutter Developer with hands-on experience in designing, architecting, and deploying cross-platform mobile applications for Android and iOS. Skilled in Dart, Flutter, state management (Bloc, Provider, GetX), and RESTful API integration with backend systems. Adept at Firebase, Sqflite, and performance optimization using modern Flutter best practices. Strong foundation in Git-based collaboration, Agile methodologies, and UI/UX implementation from Figma. Eager to contribute to enterprise ERPNext-integrated mobile solutions with clean, scalable, and maintainable code.
            </p>
          </div>

          {/* Skills */}
          <div className="mb-8">
            <h3 className="text-lg font-bold uppercase border-b border-slate-300 mb-3 pb-1">Skills</h3>
            <div className="grid grid-cols-1 gap-y-2 text-sm">
              <p><span className="font-bold">Technical Skills:</span> Flutter, Dart, Python, Django, HTML, CSS, JavaScript, Sqflite, Bloc, Provider, GetX, REST API’s, Firebase, Git, GitHub, Postman, Figma, Payment Integration.</p>
              <p><span className="font-bold">Other Skills:</span> Teamwork, Time Management, Leadership, Listening, Multitasking, Adaptability, Strong Communication.</p>
              <p><span className="font-bold">Languages:</span> English – Fluent, Malayalam – Fluent, Hindi – Basic, Tamil – Conversational</p>
            </div>
          </div>

          {/* Experience */}
          <div className="mb-8">
            <h3 className="text-lg font-bold uppercase border-b border-slate-300 mb-3 pb-1">Experience</h3>
            
            <div className="mb-4">
              <div className="flex justify-between items-baseline font-bold text-base">
                <h4>Flutter Developer - Intern, Global Health Opinion Inc</h4>
                <span className="text-sm font-normal">November 2023 – Present</span>
              </div>
              <ul className="list-disc list-inside text-sm mt-1 space-y-1">
                <li>Developed and maintained Flutter-based enterprise mobile applications for Android and iOS.</li>
                <li>Integrated RESTful APIs with backend services for seamless data exchange.</li>
                <li><span className="font-semibold">Tools & Tech:</span> Flutter, Dart, Bloc, GetX, Dio, Figma, Git.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between items-baseline font-bold text-base">
                <h4>Flutter Developer - Intern, Luminar TechnoLab Kochi, WA</h4>
                <span className="text-sm font-normal">February 2023 – July 2023</span>
              </div>
              <ul className="list-disc list-inside text-sm mt-1 space-y-1">
                <li>Completed a six month training on flutter development.</li>
                <li>State Management: Bloc, Provider, Riverpod, REST APIs, Firebase, SQflite.</li>
              </ul>
            </div>
          </div>

          {/* Projects */}
          <div className="mb-8">
            <h3 className="text-lg font-bold uppercase border-b border-slate-300 mb-3 pb-1">Projects</h3>
            
            <div className="mb-3">
              <h4 className="font-bold text-base">PetCare and Rescue - Flutter</h4>
              <ul className="list-disc list-inside text-sm mt-1">
                <li>Developed a Flutter-based Pet Care & Rescue mobile application enabling users to report, adopt, and track rescued animals with integrated maps and real-time updates.</li>
              </ul>
            </div>

            <div className="mb-3">
              <h4 className="font-bold text-base">Chat Application - Flutter</h4>
              <ul className="list-disc list-inside text-sm mt-1">
                <li>Developed a real-time 1-to-1 chat application with Google Sign-In, Firebase Authentication, and Cloud Firestore, featuring instant messaging, contacts integration, and a responsive UI.</li>
                <li><span className="font-semibold">Tools Used:</span> Firebase, Google Auth</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-base">Saint Connect - Python Django</h4>
              <ul className="list-disc list-inside text-sm mt-1">
                <li>Built a Django-powered Church Management System that streamlined event scheduling, auditorium booking, donation tracking, and member record management, improving administrative efficiency.</li>
                <li><span className="font-semibold">Tools Used:</span> Django, HTML, CSS, SQLite</li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-lg font-bold uppercase border-b border-slate-300 mb-3 pb-1">Education</h3>
            
            <div className="mb-3">
              <div className="flex justify-between items-baseline font-bold text-base">
                <h4>Master of Computer Application</h4>
                <span className="text-sm font-normal">2023 - 2025</span>
              </div>
              <p className="text-sm">Mar Athanasios College For Advanced Studies, Thiruvalla | MG University</p>
            </div>

            <div>
              <div className="flex justify-between items-baseline font-bold text-base">
                <h4>Bachelor of Computer Application</h4>
                <span className="text-sm font-normal">2020 - 2023</span>
              </div>
              <p className="text-sm">SAS SNDP YOGAM COLLEGE KONNI, PATHANAMTHITTA | MG University</p>
            </div>
          </div>

        </div>
        
        {/* Mobile Download Button (Footer) */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 sm:hidden">
            <button 
              onClick={generateResumePDF}
              className="flex items-center justify-center w-full px-4 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 cursor-pointer"
            >
              Download PDF
            </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;