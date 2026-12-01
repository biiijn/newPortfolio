import React, { useEffect, useMemo, useState } from 'react';
import Section from './Section';
import { GitHubIcon } from './Icons';
import { RevealBlock, SpotlightSurface } from './MotionPrimitives';
import petcareImg from '../src/assets/images/project_petcare_ivory_1795718738090.jpg';
import quantumChatImg from '../src/assets/images/project_quantum_copper_1795718738392.jpg';
import saintConnectImg from '../src/assets/images/project_saint_ivory_1795718739434.jpg';

type ProjectCategory = 'All' | 'Flutter' | 'Realtime' | 'Full-Stack';

interface Project {
  title: string;
  platform: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  highlights?: string[];
  tools: string[];
  link: string;
  image?: string;
}

const STUDIO_IMAGES = [petcareImg, quantumChatImg, saintConnectImg];

const FALLBACK_PROJECTS: Project[] = [
  {
    title: 'PRx.care – Patient Journey Management',
    platform: 'Healthcare · Flutter',
    category: 'Flutter',
    description:
      'Healthcare mobile app supporting appointment scheduling, real-time patient tracking, and ABHA health record integration.',
    highlights: [
      'Developed core modules of a healthcare mobile app supporting appointment scheduling and real-time patient tracking.',
      'Integrated ABHA (Ayushman Bharat Health Account) for secure identity verification and health record access.',
      'Built real-time data synchronization for patient workflows using Firebase and REST APIs with clean, maintainable architecture.',
    ],
    tools: ['Flutter', 'Dart', 'GetX', 'Firebase', 'AWS Services', 'REST APIs'],
    link: 'https://github.com/biiijn',
    image: saintConnectImg,
  },
  {
    title: 'Second Opinion – Medical Consultation',
    platform: 'Telemedicine · Realtime',
    category: 'Realtime',
    description:
      'Online medical consultation platform enabling remote consultations, secure medical report uploads, and tuned responsiveness.',
    highlights: [
      'Built a telemedicine app enabling remote consultations and secure medical report uploads.',
      'Implemented predictable state flows using Bloc backed by REST APIs and Firebase.',
      'Improved user experience and app responsiveness through optimized layouts and performance tuning.',
    ],
    tools: ['Flutter', 'Dart', 'Bloc', 'REST APIs', 'Firebase', 'Material UI'],
    link: 'https://github.com/biiijn',
    image: quantumChatImg,
  },
  {
    title: 'PetCare and Rescue',
    platform: 'Mobile · Flutter',
    category: 'Flutter',
    description:
      'A reporting and tracking platform for animal rescue with integrated real-time maps and adoption workflows.',
    highlights: [
      'Geolocated rescue incident reporting with live Google Maps pin tracking.',
      'Structured Flutter state workflow separating map overlays, shelter feeds, and forms.',
      'Firebase media storage and instant status updates for rescue coordinators.',
    ],
    tools: ['Flutter', 'Firebase', 'Google Maps'],
    link: 'https://github.com/biiijn',
    image: petcareImg,
  },
];

interface ProjectCardProps {
  project: Project;
  index: number;
  imageSrc: string;
  onSelect: (project: Project, imageSrc: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, imageSrc, onSelect }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <RevealBlock delay={index * 90} direction="up" className="h-full">
      <SpotlightSurface
        className="h-full flex flex-col group cursor-pointer"
        onClick={() => onSelect(project, imageSrc)}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-ivory-elevated border-b border-ink/[0.08]">
          {!imgFailed ? (
            <img
              src={imageSrc}
              alt={`${project.title} showcase`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-ivory-surface to-ivory-elevated text-center">
              <GitHubIcon className="w-8 h-8 text-primary mb-2" />
              <span className="font-display font-semibold text-sm text-ink">{project.title}</span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1C1613]/25 via-transparent to-transparent pointer-events-none"
          />
        </div>

        <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-primary font-medium">
              {project.platform}
            </p>
            <h3 className="font-display text-xl font-bold text-ink group-hover:text-primary transition-colors duration-200">
              {project.title}
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed line-clamp-3">
              {project.description}
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-ink/[0.08]">
            <p className="text-xs font-mono text-ink-subtle truncate">
              {project.tools.join(' · ')}
            </p>
            <div className="flex items-center justify-between text-xs font-semibold text-ink group-hover:text-primary transition-colors">
              <span>Inspect Case Study</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </div>
          </div>
        </div>
      </SpotlightSurface>
    </RevealBlock>
  );
};

const SESSION_CACHE_KEY = 'bijin_curated_projects_v1';

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [isLoading, setIsLoading] = useState(false);
  const [syncSource, setSyncSource] = useState<'curated' | 'github'>('curated');
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [selectedDrawer, setSelectedDrawer] = useState<{ project: Project; imageSrc: string } | null>(null);

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(SESSION_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as Project[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProjects(parsed);
          setSyncSource('github');
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const syncWithGitHub = async () => {
    setIsLoading(true);
    setSyncNotice(null);
    try {
      const githubResponse = await fetch(
        'https://api.github.com/users/biiijn/repos?sort=pushed&direction=desc&per_page=6'
      );
      if (!githubResponse.ok) {
        throw new Error('Unable to reach GitHub repositories right now.');
      }
      const repos: Array<{ name: string; description: string | null }> =
        await githubResponse.json();

      const curateResponse = await fetch('/api/projects/curate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repos }),
      });

      const data = await curateResponse.json();
      if (!curateResponse.ok) {
        throw new Error(data?.error || 'Live GitHub curation failed.');
      }

      if (Array.isArray(data.projects) && data.projects.length > 0) {
        const normalized: Project[] = data.projects.map((p: Partial<Project>, idx: number) => ({
          title: p.title || `Project ${idx + 1}`,
          platform: p.platform || 'Software Engineering',
          category:
            p.category === 'Flutter' || p.category === 'Realtime' || p.category === 'Full-Stack'
              ? p.category
              : 'Flutter',
          description: p.description || 'Technical repository curated from GitHub.',
          highlights:
            Array.isArray(p.highlights) && p.highlights.length > 0
              ? p.highlights
              : [
                  'Modular architecture designed for maintainability and clean state separation.',
                  'Production-oriented repository synced directly from GitHub activity.',
                ],
          tools: Array.isArray(p.tools) ? p.tools : ['Dart', 'Flutter'],
          link: p.link || 'https://github.com/biiijn',
          image: STUDIO_IMAGES[idx % STUDIO_IMAGES.length],
        }));
        setProjects(normalized);
        setSyncSource('github');
        setActiveCategory('All');
        try {
          sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(normalized));
        } catch {
          // Ignore storage quota errors
        }
      }
    } catch (error) {
      setSyncNotice(
        error instanceof Error
          ? error.message
          : 'Unable to sync GitHub repositories right now.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const resetToCuratedCV = () => {
    setProjects(FALLBACK_PROJECTS);
    setSyncSource('curated');
    setActiveCategory('All');
    setSyncNotice(null);
  };

  useEffect(() => {
    if (!selectedDrawer) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDrawer(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDrawer]);

  const availableCategories = useMemo(() => {
    const present = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...present] as ProjectCategory[];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <Section
      title="Featured Projects"
      subtitle="Selected mobile applications and engineering builds, with optional live GitHub repository curation."
    >
      {/* Interactive Filter Tabs + Sync Control */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-ivory-surface border border-ink/[0.09] overflow-x-auto max-w-full"
          role="tablist"
          aria-label="Project categories"
        >
          {availableCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-primary text-[#FFFBF7]'
                    : 'text-ink-muted hover:text-ink hover:bg-ink/[0.04]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {syncSource === 'github' && (
            <button
              type="button"
              onClick={resetToCuratedCV}
              className="px-3 py-2 text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              Show CV Projects
            </button>
          )}
          <button
            type="button"
            onClick={syncWithGitHub}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-ivory-surface border border-ink/[0.1] text-xs font-semibold text-ink hover:border-primary/60 hover:text-primary disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>{isLoading ? 'Syncing GitHub...' : 'Sync from GitHub'}</span>
          </button>
        </div>
      </div>

      {syncNotice && (
        <div className="mb-8 px-4 py-3 rounded-xl bg-ivory-surface border border-primary/30 text-xs text-ink-muted flex items-center justify-between gap-4">
          <span>{syncNotice}</span>
          <button
            type="button"
            onClick={() => setSyncNotice(null)}
            className="text-primary font-semibold hover:underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={`${project.title}-${index}`}
            project={project}
            index={index}
            imageSrc={project.image || STUDIO_IMAGES[index % STUDIO_IMAGES.length]}
            onSelect={(proj, imageSrc) => setSelectedDrawer({ project: proj, imageSrc })}
          />
        ))}
      </div>

      {/* Slide-Over Project Detail Drawer */}
      {selectedDrawer && (
        <div
          className="fixed inset-0 z-[110] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <div
            className="absolute inset-0 bg-[#1C1613]/45 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedDrawer(null)}
          />

          <aside className="relative w-full max-w-xl h-full bg-ivory border-l border-ink/[0.1] overflow-y-auto animate-drawer-in flex flex-col justify-between shadow-2xl">
            <div>
              <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-ivory/95 backdrop-blur-md border-b border-ink/[0.09]">
                <span className="text-xs font-mono uppercase tracking-wider text-primary font-medium">
                  {selectedDrawer.project.platform}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDrawer(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-muted hover:text-ink hover:bg-ink/[0.06] transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6 md:p-8 space-y-8">
                <div className="aspect-[16/10] rounded-xl overflow-hidden border border-ink/[0.1] bg-ivory-surface">
                  <img
                    src={selectedDrawer.imageSrc}
                    alt={selectedDrawer.project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <h3
                    id="drawer-project-title"
                    className="font-display text-2xl md:text-3xl font-extrabold text-ink"
                  >
                    {selectedDrawer.project.title}
                  </h3>
                  <p className="text-ink-muted leading-relaxed text-sm md:text-base">
                    {selectedDrawer.project.description}
                  </p>
                </div>

                {selectedDrawer.project.highlights && selectedDrawer.project.highlights.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-ink/[0.09]">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-ink-subtle">
                      Architecture Highlights
                    </h4>
                    <ul className="space-y-3">
                      {selectedDrawer.project.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed">
                          <span className="font-mono text-xs text-primary font-semibold mt-0.5 tabular-nums">
                            0{i + 1}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-2 pt-4 border-t border-ink/[0.09]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-ink-subtle">
                    Stack &amp; Tooling
                  </h4>
                  <p className="font-mono text-sm text-ink">
                    {selectedDrawer.project.tools.join('  ·  ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 border-t border-ink/[0.09] bg-ivory-surface flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedDrawer(null)}
                className="px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
              >
                Close
              </button>
              <a
                href={selectedDrawer.project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-[#FFFBF7] text-sm font-semibold rounded-xl hover:bg-secondary transition-colors whitespace-nowrap shrink-0"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>View Source on GitHub</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </Section>
  );
};

export default Projects;