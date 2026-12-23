import React, { useState } from 'react';
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import {
  EDITORIAL_EASE,
  ScrollProgressBar,
  scrollToTarget,
  usePrefersReducedMotion,
} from './MotionPrimitives';

interface HeaderProps {
  activeSection: string;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', count: '01' },
  { id: 'about', label: 'About', count: '02' },
  { id: 'projects', label: 'Work', count: '03' },
  { id: 'skills', label: 'Skills', count: '04' },
  { id: 'contact', label: 'Contact', count: '05' },
];

const Header: React.FC<HeaderProps> = ({ activeSection, onOpenResume }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 48;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  });

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const href = event.currentTarget.getAttribute('href');
    if (!href) return;
    scrollToTarget(href.substring(1), prefersReduced);
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-300 ${
        isScrolled ? 'pt-3 px-4 sm:px-6' : 'pt-0 px-0'
      }`}
    >
      <div
        className={`relative mx-auto flex items-center justify-between gap-6 transition-all duration-300 ${
          isScrolled
            ? 'max-w-[1120px] rounded-full bg-white/88 backdrop-blur-xl border border-black/[0.08] shadow-[0_14px_34px_-16px_rgba(18,18,18,0.22)] px-5 sm:px-7 py-2.5 text-ink'
            : 'max-w-[1280px] bg-transparent px-6 sm:px-10 lg:px-12 py-5 text-white'
        }`}
      >
        {/* Scroll Progress Line inside pill bottom or transparent bar */}
        <div className="absolute bottom-0 left-6 right-6 overflow-hidden rounded-full h-[2px] pointer-events-none">
          <ScrollProgressBar onOrange={!isScrolled} />
        </div>

        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className={`font-display text-lg sm:text-xl font-extrabold tracking-[-0.03em] whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 ${
            isScrolled
              ? 'text-ink focus-visible:ring-primary'
              : 'text-white focus-visible:ring-white'
          }`}
        >
          Portfolio<sup className="text-[11px] font-semibold ml-0.5">®</sup>
        </a>

        {/* Primary Single-Line Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleNavClick}
                className={`group relative inline-flex items-start gap-0.5 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 ${
                  isScrolled
                    ? isActive
                      ? 'text-primary focus-visible:ring-primary'
                      : 'text-ink-muted hover:text-ink focus-visible:ring-primary'
                    : isActive
                      ? 'text-white focus-visible:ring-white'
                      : 'text-white/80 hover:text-white focus-visible:ring-white'
                }`}
              >
                <span>{item.label}</span>
                <sup
                  className={`font-mono text-[9px] leading-none mt-0.5 ${
                    isScrolled
                      ? isActive
                        ? 'text-primary'
                        : 'text-ink-subtle'
                      : 'text-white/65'
                  }`}
                >
                  {item.count}
                </sup>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left transition-transform duration-300 ease-editorial ${
                    isScrolled ? 'bg-primary' : 'bg-white'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Resume CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${
              isScrolled
                ? 'bg-ink text-white hover:bg-primary focus-visible:ring-primary'
                : 'bg-white text-ink hover:bg-white/90 focus-visible:ring-white'
            }`}
          >
            Resume CV
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 ${
              isScrolled
                ? 'text-ink hover:bg-black/[0.06] focus-visible:ring-primary'
                : 'text-white hover:bg-white/15 focus-visible:ring-white'
            }`}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <m.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="md:hidden mt-2 mx-4 rounded-3xl bg-white/95 backdrop-blur-xl border border-black/[0.08] shadow-xl px-6 py-5 flex flex-col gap-1.5 text-ink"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                    isActive ? 'text-primary' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-ink-subtle">{item.count}</span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onOpenResume();
              }}
              className="mt-2 w-full py-3 bg-ink text-white text-sm font-semibold rounded-full hover:bg-primary transition-colors"
            >
              View Resume CV
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;