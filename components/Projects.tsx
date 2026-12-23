import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import Section from './Section';
import { GitHubIcon } from './Icons';
import {
  EDITORIAL_EASE,
  modalBackdropVariants,
  RevealBlock,
  SpotlightSurface,
} from './MotionPrimitives';

type ProjectCategory = 'All' | 'Flutter' | 'Realtime' | 'Full-Stack';

interface Project {
  slug: string;
  title: string;
  platform: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  highlights?: string[];
  tools: string[];
  screenshots: string[];
  fallbackImage: string;
  repoUrl?: string;
  liveUrl?: string;
}

const FALLBACK_IMAGES = [
  '/images/projects/prx-care.webp',
  '/images/projects/second-opinion.webp',
  '/images/projects/petcare-rescue.webp',
];

const FEATURED_PROJECTS: Project[] = [
  {
    slug: 'prx-care',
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
    screenshots: ['/projects/prx-care/1.webp', '/projects/prx-care/2.webp'],
    fallbackImage: '/images/projects/prx-care.webp',
  },
  {
    slug: 'second-opinion',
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
    screenshots: ['/projects/second-opinion/1.webp', '/projects/second-opinion/2.webp'],
    fallbackImage: '/images/projects/second-opinion.webp',
  },
  {
    slug: 'petcare-rescue',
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
    screenshots: ['/projects/petcare-rescue/1.webp', '/projects/petcare-rescue/2.webp'],
    fallbackImage: '/images/projects/petcare-rescue.webp',
  },
];

interface PhoneScreenImageProps {
  screenshots: string[];
  fallbackImage: string;
  alt: string;
  activeIndex?: number;
  className?: string;
}

const PhoneScreenImage: React.FC<PhoneScreenImageProps> = ({
  screenshots,
  fallbackImage,
  alt,
  activeIndex = 0,
  className = '',
}) => {
  const [useFallback, setUseFallback] = useState(false);
  const src = useFallback ? fallbackImage : screenshots[activeIndex] || fallbackImage;

  useEffect(() => {
    setUseFallback(false);
  }, [activeIndex, screenshots]);

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        if (!useFallback) setUseFallback(true);
      }}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
  layoutIdPrefix: string;
  onSelect: (project: Project, cardLayoutId: string) => void;
  wideCard?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  layoutIdPrefix,
  onSelect,
  wideCard = false,
}) => {
  const cardLayoutId = `${layoutIdPrefix}-${project.slug}`;

  return (
    <RevealBlock delay={index * 80} direction="up" className="h-full">
      <m.div
        layoutId={cardLayoutId}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className="h-full"
      >
        <SpotlightSurface
          cursorLabel="view"
          onClick={() => onSelect(project, cardLayoutId)}
          className={`h-full flex ${wideCard ? 'flex-row items-stretch' : 'flex-col'} group cursor-pointer shadow-[0_18px_40px_-28px_rgba(18,18,18,0.18)]`}
        >
          {/* Phone-Frame Mockup Container */}
          <div
            className={`relative bg-paper flex items-center justify-center p-5 ${
              wideCard
                ? 'w-[225px] shrink-0 border-r border-black/[0.07]'
                : 'aspect-[4/3] border-b border-black/[0.07]'
            }`}
          >
            <div className="relative h-full max-h-[255px] aspect-[9/17] rounded-[24px] border-[4px] border-ink bg-cardDark shadow-[0_14px_30px_-14px_rgba(18,18,18,0.4)] overflow-hidden transition-transform duration-500 ease-editorial group-hover:-translate-y-1 group-hover:scale-[1.02]">
              <div
                aria-hidden="true"
                className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-1.5 rounded-full bg-white/15 z-20"
              />
              <PhoneScreenImage
                screenshots={project.screenshots}
                fallbackImage={project.fallbackImage}
                alt={`${project.title} mobile app interface`}
              />
            </div>
          </div>

          <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">
                {project.platform}
              </p>
              <h3 className="font-display text-xl font-bold tracking-tight text-ink group-hover:text-primary transition-colors duration-200">
                {project.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-black/[0.07]">
              <p className="text-xs font-mono text-ink-subtle truncate">
                {project.tools.join(' · ')}
              </p>
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(project, cardLayoutId);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink group-hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  <span>Inspect Case Study</span>
                  <span
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`View ${project.title} source repository`}
                      className="text-xs font-mono text-ink-muted hover:text-primary transition-colors"
                    >
                      Repo
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${project.title} live listing`}
                      className="text-xs font-mono text-primary hover:underline"
                    >
                      Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </SpotlightSurface>
      </m.div>
    </RevealBlock>
  );
};

const SESSION_CACHE_KEY = 'bijin_github_repos_v2';

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(FEATURED_PROJECTS);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [isLoading, setIsLoading] = useState(false);
  const [syncSource, setSyncSource] = useState<'curated' | 'github'>('curated');
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [selectedModal, setSelectedModal] = useState<{
    project: Project;
    layoutId: string;
  } | null>(null);
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  const prefersReduced = useReducedMotion();
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: horizontalTrackRef,
    offset: ['start start', 'end end'],
  });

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
      const repos: Array<{
        name: string;
        description: string | null;
        html_url: string;
        homepage?: string | null;
        language?: string | null;
        topics?: string[];
      }> = await githubResponse.json();

      if (Array.isArray(repos) && repos.length > 0) {
        const normalized: Project[] = repos.slice(0, 3).map((repo, idx) => ({
          slug: `gh-${repo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
          title: repo.name.replace(/[-_]/g, ' '),
          platform: repo.language ? `${repo.language} · GitHub` : 'Open Source · GitHub',
          category:
            repo.language?.toLowerCase() === 'dart'
              ? 'Flutter'
              : repo.topics?.includes('realtime')
                ? 'Realtime'
                : 'Full-Stack',
          description:
            repo.description || 'Public repository maintained on GitHub.',
          highlights: [
            `Repository: ${repo.name}`,
            repo.language
              ? `Primary language: ${repo.language}`
              : 'Cross-platform mobile and web repository.',
          ],
          tools:
            Array.isArray(repo.topics) && repo.topics.length > 0
              ? repo.topics.slice(0, 5)
              : repo.language
                ? [repo.language]
                : ['Dart', 'Flutter'],
          screenshots: [`/projects/${repo.name.toLowerCase()}/1.webp`],
          fallbackImage: FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length],
          repoUrl: repo.html_url,
          liveUrl:
            repo.homepage && repo.homepage.trim().startsWith('http')
              ? repo.homepage.trim()
              : undefined,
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
    setProjects(FEATURED_PROJECTS);
    setSyncSource('curated');
    setActiveCategory('All');
    setSyncNotice(null);
    try {
      sessionStorage.removeItem(SESSION_CACHE_KEY);
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    if (!selectedModal) return;
    setActiveShotIndex(0);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedModal]);

  const availableCategories = useMemo(() => {
    const present = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...present] as ProjectCategory[];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const usePinnedDesktop = !prefersReduced && filteredProjects.length > 1;
  const maxTranslatePercent = Math.max(0, (filteredProjects.length - 1) * 28);
  const trackX = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', `-${maxTranslatePercent}%`]
  );

  return (
    <Section
      tag="SELECTED WORK"
      leadHeadline="MY"
      mutedHeadline="PROJECTS."
      subtitle="Healthcare systems and mobile builds framed in Flutter viewports, with optional live GitHub sync."
      tone="tinted"
    >
      {/* Interactive Filter Tabs + Sync Control */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div
          className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-black/[0.08] overflow-x-auto max-w-full"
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
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'bg-ink text-white'
                    : 'text-ink-muted hover:text-ink hover:bg-black/[0.04]'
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
              className="px-3.5 py-2 text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
            >
              Show CV Projects
            </button>
          )}
          <button
            type="button"
            onClick={syncWithGitHub}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/[0.09] text-xs font-semibold text-ink hover:border-primary/60 hover:text-primary disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>{isLoading ? 'Syncing GitHub...' : 'Sync from GitHub'}</span>
          </button>
        </div>
      </div>

      {syncNotice && (
        <div className="mb-8 px-4 py-3 rounded-2xl bg-white border border-primary/30 text-xs text-ink-muted flex items-center justify-between gap-4">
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

      {/* Desktop Pinned Horizontal Showcase */}
      {usePinnedDesktop ? (
        <div
          ref={horizontalTrackRef}
          className="hidden lg:block relative h-[215vh]"
        >
          <div className="sticky top-24 h-[calc(100vh-7rem)] flex flex-col justify-center overflow-hidden">
            <div className="flex items-center justify-between mb-5">
              <span className="font-mono text-xs text-ink-subtle uppercase tracking-wider">
                Scroll to pan showcase · {filteredProjects.length} builds
              </span>
              <div className="w-36 h-[2px] bg-black/[0.1] overflow-hidden rounded-full">
                <m.div
                  style={{ scaleX: scrollYProgress }}
                  className="h-full bg-primary origin-left"
                />
              </div>
            </div>

            <m.div
              style={{ x: trackX }}
              className="flex gap-6 will-change-transform pr-12"
            >
              {filteredProjects.map((project, index) => (
                <div
                  key={project.slug}
                  className="w-[570px] xl:w-[620px] shrink-0"
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    layoutIdPrefix="desktop-pin"
                    wideCard
                    onSelect={(proj, layoutId) =>
                      setSelectedModal({ project: proj, layoutId })
                    }
                  />
                </div>
              ))}
            </m.div>
          </div>
        </div>
      ) : null}

      {/* Mobile Vertical Stack (+ Desktop fallback when reduced-motion or single filtered item) */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${
          usePinnedDesktop ? 'lg:hidden' : ''
        }`}
      >
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            layoutIdPrefix="grid-card"
            onSelect={(proj, layoutId) =>
              setSelectedModal({ project: proj, layoutId })
            }
          />
        ))}
      </div>

      {/* Shared-Layout Morphing Project Detail Modal */}
      <AnimatePresence>
        {selectedModal && (
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <m.div
              variants={prefersReduced ? undefined : modalBackdropVariants}
              initial={prefersReduced ? undefined : 'hidden'}
              animate={prefersReduced ? undefined : 'visible'}
              exit={prefersReduced ? undefined : 'exit'}
              className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
              onClick={() => setSelectedModal(null)}
            />

            <m.div
              layoutId={prefersReduced ? undefined : selectedModal.layoutId}
              transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl border border-black/[0.1] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 bg-paper border-b border-black/[0.08]">
                <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                  {selectedModal.project.platform}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedModal(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-ink-muted hover:text-ink hover:bg-black/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="overflow-y-auto p-6 md:p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-5 flex flex-col items-center gap-3">
                    <div className="relative w-full max-w-[210px] aspect-[9/17] rounded-[28px] border-[5px] border-ink bg-cardDark shadow-xl overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-white/15 z-20"
                      />
                      <PhoneScreenImage
                        screenshots={selectedModal.project.screenshots}
                        fallbackImage={selectedModal.project.fallbackImage}
                        activeIndex={activeShotIndex}
                        alt={selectedModal.project.title}
                      />
                    </div>

                    {selectedModal.project.screenshots.length > 1 && (
                      <div className="flex items-center gap-2">
                        {selectedModal.project.screenshots.map((_, shotIdx) => (
                          <button
                            key={shotIdx}
                            type="button"
                            onClick={() => setActiveShotIndex(shotIdx)}
                            aria-label={`View screenshot ${shotIdx + 1}`}
                            className={`px-2.5 py-1 rounded-full text-xs font-mono transition-colors ${
                              activeShotIndex === shotIdx
                                ? 'bg-primary text-white'
                                : 'bg-paper text-ink-muted hover:text-ink border border-black/[0.09]'
                            }`}
                          >
                            0{shotIdx + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-7 space-y-5">
                    <div className="space-y-3">
                      <h3
                        id="modal-project-title"
                        className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-ink"
                      >
                        {selectedModal.project.title}
                      </h3>
                      <p className="text-ink-muted leading-relaxed text-sm md:text-base">
                        {selectedModal.project.description}
                      </p>
                    </div>

                    {selectedModal.project.highlights &&
                      selectedModal.project.highlights.length > 0 && (
                        <div className="space-y-3 pt-4 border-t border-black/[0.08]">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-ink-subtle">
                            Architecture Highlights
                          </h4>
                          <ul className="space-y-2.5">
                            {selectedModal.project.highlights.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed"
                              >
                                <span className="font-mono text-xs text-primary font-semibold mt-0.5 tabular-nums">
                                  0{i + 1}.
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    <div className="space-y-2 pt-4 border-t border-black/[0.08]">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-ink-subtle">
                        Stack &amp; Tooling
                      </h4>
                      <p className="font-mono text-sm text-ink">
                        {selectedModal.project.tools.join('  ·  ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-black/[0.08] bg-paper flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedModal(null)}
                  className="px-4 py-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
                >
                  Close
                </button>

                <div className="flex flex-wrap items-center gap-3">
                  {selectedModal.project.repoUrl && (
                    <a
                      href={selectedModal.project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-black/[0.1] text-ink text-sm font-semibold rounded-full hover:border-primary/60 hover:text-primary transition-colors whitespace-nowrap shrink-0"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      <span>View Repository</span>
                    </a>
                  )}
                  {selectedModal.project.liveUrl && (
                    <a
                      href={selectedModal.project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-secondary transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open Live Listing</span>
                    </a>
                  )}
                </div>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
};

export default Projects;