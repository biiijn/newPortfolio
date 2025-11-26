import React, { useState } from 'react';

interface HeaderProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
];

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const href = event.currentTarget.getAttribute('href');
    if (!href) return;

    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
      });
    }

    setIsMenuOpen(false); // Always close menu on link click
  };
  
  const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => {
    const isActive = activeSection === href.substring(1);
    return (
      <a
        href={href}
        onClick={handleNavClick}
        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
          isActive ? 'text-blue-500' : 'text-slate-600 hover:text-blue-500'
        }`}
      >
        {children}
      </a>
    );
  };

  return (
    <header className="sticky top-0 z-50 px-6 sm:px-12 md:px-20 lg:px-28 xl:px-48 max-w-screen-xl mx-auto">
      <nav className="flex items-center justify-between h-16 bg-slate-50/80 backdrop-blur-sm rounded-b-lg px-4 -mx-4 border-b border-slate-200/50">
        <a href="#home" onClick={handleNavClick} className="text-xl font-bold text-slate-900 tracking-wider">
          Bijin <span className="text-blue-500">B</span>
        </a>
        <div className="hidden md:flex items-center space-x-4">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.id} href={`#${item.id}`}>{item.label}</NavLink>
          ))}
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-700 hover:text-blue-500 focus:outline-none">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>
      {isMenuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-sm rounded-lg mt-2 p-2 shadow-lg ring-1 ring-slate-200">
          <div className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => (
               <NavLink key={item.id} href={`#${item.id}`}>{item.label}</NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;