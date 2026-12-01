import React, { useEffect, useState } from 'react';
import { generateResumePDF, RESUME_PDF_URL } from './resumeUtils';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState<'formatted' | 'pdf'>('formatted');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#1C1613]/45 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl bg-ivory rounded-2xl border border-ink/[0.12] overflow-hidden flex flex-col max-h-[90vh] animate-modal-in shadow-2xl">
        {/* Header Controls */}
        <div className="flex flex-wrap justify-between items-center gap-3 px-6 py-4 border-b border-ink/[0.09] bg-ivory-surface">
          <div className="flex items-center gap-4">
            <h3 id="resume-modal-title" className="font-display text-lg font-bold text-ink">
              Curriculum Vitae
            </h3>

            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-ivory border border-ink/[0.09]">
              <button
                type="button"
                onClick={() => setViewMode('formatted')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'formatted'
                    ? 'bg-primary text-[#FFFBF7]'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Formatted CV
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'pdf'
                    ? 'bg-primary text-[#FFFBF7]'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Original PDF
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={generateResumePDF}
              className="hidden sm:inline-flex items-center px-4 py-2 bg-primary text-[#FFFBF7] text-xs font-semibold rounded-lg hover:bg-secondary transition-colors whitespace-nowrap shrink-0"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-9 h-9 flex items-center justify-center text-ink-muted hover:text-ink hover:bg-ink/[0.06] rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content Body */}
        {viewMode === 'pdf' ? (
          <div className="flex-1 min-h-[65vh] bg-ivory-elevated/60 p-3 sm:p-5">
            <iframe
              src={RESUME_PDF_URL}
              title="Bijin B Resume PDF"
              className="w-full h-[68vh] rounded-xl border border-ink/[0.1] bg-white"
            />
          </div>
        ) : (
          <div className="overflow-y-auto p-4 sm:p-8 bg-ivory-elevated/60">
            <div className="max-w-3xl mx-auto p-8 sm:p-12 bg-white text-slate-900 rounded-xl border border-ink/[0.08] shadow-sm leading-relaxed">
              <div className="text-center mb-8 border-b-2 border-[#1C1613] pb-6">
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight mb-1 text-[#1C1613]">
                  Bijin B
                </h1>
                <h2 className="text-lg text-[#5C4F46] font-medium mb-3">
                  Flutter Developer
                </h2>
                <p className="text-sm text-slate-600 flex flex-wrap justify-center gap-x-3 gap-y-1">
                  <span>Kochi</span>
                  <span aria-hidden="true">·</span>
                  <a href="mailto:bijinbiju968@gmail.com" className="hover:text-[#B84A24]">
                    bijinbiju968@gmail.com
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href="tel:+918590637798" className="hover:text-[#B84A24] tabular-nums">
                    +91 8590637798
                  </a>
                </p>
                <div className="flex justify-center gap-4 mt-2 text-sm text-[#B84A24] font-medium">
                  <a href="https://www.linkedin.com/in/bijin-b-" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    LinkedIn
                  </a>
                  <span className="text-slate-300" aria-hidden="true">/</span>
                  <a href="https://github.com/biiijn" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    GitHub
                  </a>
                </div>
              </div>

              <div className="mb-7">
                <h3 className="text-sm font-bold uppercase tracking-wider border-b border-slate-300 mb-3 pb-1 text-[#1C1613]">
                  Career Objective
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Flutter Developer with 1 year of hands-on experience designing, developing, and maintaining cross-platform (Android &amp; iOS) mobile applications. Skilled in integrating RESTful APIs and third-party libraries (Firebase, Dio), with a strong foundation in mobile app development principles, clean architecture, and state management (Bloc, GetX, Provider, Riverpod). Comfortable troubleshooting, debugging, and optimizing app performance, and collaborating closely with UI/UX designers to build responsive, production-ready interfaces. Working knowledge of native Android development (Kotlin).
                </p>
              </div>

              <div className="mb-7">
                <h3 className="text-sm font-bold uppercase tracking-wider border-b border-slate-300 mb-3 pb-1 text-[#1C1613]">
                  Technical Skills
                </h3>
                <div className="space-y-1.5 text-sm text-slate-700">
                  <p>
                    <span className="font-semibold text-slate-900">Mobile Development:</span> Flutter, Dart, Cross-platform (Android &amp; iOS), Kotlin (native Android), Responsive UI
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">APIs &amp; Integrations:</span> RESTful APIs, Third-party Libraries (Firebase, Dio), JSON parsing
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">State Management:</span> Bloc, Cubit, GetX, Provider, Riverpod
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Architecture &amp; Best Practices:</span> Clean Architecture, MVVM, Dependency Injection, Performance Optimization
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Local Storage &amp; Database:</span> Sqflite, SQL, SharedPreferences
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Tools &amp; Version Control:</span> Git, GitHub, Postman, Figma, Android Studio
                  </p>
                </div>
              </div>

              <div className="mb-7">
                <h3 className="text-sm font-bold uppercase tracking-wider border-b border-slate-300 mb-3 pb-1 text-[#1C1613]">
                  Experience
                </h3>

                <div className="mb-4">
                  <div className="flex flex-wrap justify-between items-baseline font-semibold text-sm text-slate-900 gap-2">
                    <h4>Junior Flutter Developer, Global Health Opinion Inc, Kochi</h4>
                    <span className="text-xs text-slate-600 tabular-nums">September 2025 – Present</span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-slate-700 mt-1 space-y-1">
                    <li>Designed, developed, and maintained 3+ cross-platform (Android &amp; iOS) Flutter applications, improving app performance by 20% and reducing screen load time.</li>
                    <li>Integrated 10+ RESTful APIs and third-party libraries (Firebase, Dio) using Bloc/GetX state management, enabling reliable real-time data synchronization.</li>
                    <li>Tools &amp; Tech: Flutter, Dart, Bloc, GetX, Dio, Figma, Git, Firebase.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap justify-between items-baseline font-semibold text-sm text-slate-900 gap-2">
                    <h4>Flutter Developer – Intern, Luminar Techno Lab Kochi</h4>
                    <span className="text-xs text-slate-600 tabular-nums">February 2025 – July 2025</span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-slate-700 mt-1 space-y-1">
                    <li>Built multiple responsive UI screens using Flutter, integrated REST APIs, and handled JSON data parsing.</li>
                    <li>Tools &amp; Tech: Bloc, Provider, Riverpod, REST APIs, Firebase, Sqflite.</li>
                  </ul>
                </div>
              </div>

              <div className="mb-7">
                <h3 className="text-sm font-bold uppercase tracking-wider border-b border-slate-300 mb-3 pb-1 text-[#1C1613]">
                  Projects
                </h3>
                <div className="space-y-4 text-sm text-slate-700">
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      PRx.care – Patient Journey Management System · Junior Flutter Developer
                    </h4>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>Developed core modules of a healthcare mobile app supporting appointment scheduling and real-time patient tracking.</li>
                      <li>Integrated ABHA (Ayushman Bharat Health Account) for secure identity verification and health record access.</li>
                      <li>Built real-time data synchronization for patient workflows using Firebase and REST APIs, following clean, maintainable coding practices.</li>
                      <li>Tools &amp; Technologies: Flutter, Dart, REST APIs, GetX, Firebase, AWS Services, Material UI, Cupertino UI.</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      Second Opinion – Online Medical Consultation Platform · Junior Flutter Developer
                    </h4>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>Built a telemedicine app enabling remote consultations and secure medical report uploads.</li>
                      <li>Improved user experience and app responsiveness through optimized layouts and performance tuning.</li>
                      <li>Tools &amp; Technologies: Flutter, Dart, Bloc, REST APIs, Firebase, Material UI, Responsive Design.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider border-b border-slate-300 mb-3 pb-1 text-[#1C1613]">
                  Education
                </h3>
                <div className="space-y-2.5 text-sm text-slate-700">
                  <div>
                    <div className="flex flex-wrap justify-between items-baseline font-semibold text-slate-900 gap-2">
                      <h4>Master of Computer Applications (MCA), Computer Science</h4>
                      <span className="text-xs text-slate-600 tabular-nums">2023 – 2025</span>
                    </div>
                    <p>Mar Athanasios College for Advanced Studies (MG University), Thiruvalla</p>
                  </div>
                  <div>
                    <div className="flex flex-wrap justify-between items-baseline font-semibold text-slate-900 gap-2">
                      <h4>Bachelor of Computer Applications (BCA), Computer Science</h4>
                      <span className="text-xs text-slate-600 tabular-nums">2020 – 2023</span>
                    </div>
                    <p>SAS SNDP Yogam College, Konni (MG University), Pathanamthitta</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Footer Action */}
        <div className="p-4 bg-ivory-surface border-t border-ink/[0.09] sm:hidden">
          <button
            type="button"
            onClick={generateResumePDF}
            className="flex items-center justify-center w-full px-4 py-3 bg-primary text-[#FFFBF7] text-sm font-semibold rounded-xl hover:bg-secondary transition-colors"
          >
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;