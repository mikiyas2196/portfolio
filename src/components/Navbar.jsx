import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Sun, Moon } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 140;
      let current = '#hero';
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el && el.offsetTop <= scrollPos) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(href);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory-pure/95 dark:bg-noir-primary/95 backdrop-blur-md border-b border-ivory-border dark:border-noir-surface py-3.5 shadow-sm dark:shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright rounded-lg p-1"
          aria-label="Mikiyas Sebsibe Taye Homepage"
        >
          <div className="w-10 h-10 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/40 dark:border-gold-bright/40 flex items-center justify-center font-black text-gold-dark dark:text-gold-bright group-hover:bg-gold-primary dark:group-hover:bg-gold-bright group-hover:text-noir-primary group-hover:border-gold-primary transition-all duration-300">
            {personalInfo.initials}
          </div>
          <span className="font-bold text-lg tracking-tight text-noir-primary dark:text-ivory-pure group-hover:text-gold-dark dark:group-hover:text-gold-bright transition-colors">
            {personalInfo.shortName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright ${
                  isActive
                    ? 'text-gold-dark dark:text-gold-bright bg-gold-pale dark:bg-gold-dark-tint font-semibold'
                    : 'text-noir-secondary dark:text-ivory-border hover:text-gold-dark dark:hover:text-gold-bright hover:bg-ivory-gray dark:hover:bg-noir-charcoal'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-ivory-muted dark:text-[#B5B5B5] hover:text-noir-primary dark:hover:text-ivory-pure hover:bg-ivory-gray dark:hover:bg-noir-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright"
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark'
              ? <Sun className="w-5 h-5 text-gold-bright" />
              : <Moon className="w-5 h-5 text-noir-primary" />
            }
          </button>

          <a
            href={personalInfo.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-ivory-muted dark:text-[#B5B5B5] hover:text-gold-dark dark:hover:text-gold-bright hover:bg-ivory-gray dark:hover:bg-noir-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>

          <a
            href={personalInfo.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-ivory-muted dark:text-[#B5B5B5] hover:text-gold-dark dark:hover:text-gold-bright hover:bg-ivory-gray dark:hover:bg-noir-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-ivory-muted dark:text-[#B5B5B5] hover:bg-ivory-gray dark:hover:bg-noir-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright"
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark'
              ? <Sun className="w-5 h-5 text-gold-bright" />
              : <Moon className="w-5 h-5 text-noir-primary" />
            }
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-noir-primary dark:text-ivory-border hover:bg-ivory-gray dark:hover:bg-noir-charcoal focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-gold-dark dark:text-gold-bright" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-ivory-pure dark:bg-noir-primary border-b border-ivory-border dark:border-noir-surface px-4 pt-4 pb-6 space-y-3 shadow-xl">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-2.5 text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-gold-pale dark:bg-gold-dark-tint text-gold-dark dark:text-gold-bright font-semibold'
                      : 'text-noir-secondary dark:text-ivory-border hover:bg-ivory-gray dark:hover:bg-noir-charcoal hover:text-gold-dark dark:hover:text-gold-bright'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>
          <div className="pt-4 border-t border-ivory-border dark:border-noir-surface flex items-center justify-around">
            <a
              href={personalInfo.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-sm text-noir-secondary dark:text-ivory-border hover:text-gold-dark dark:hover:text-gold-bright"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-sm text-noir-secondary dark:text-ivory-border hover:text-gold-dark dark:hover:text-gold-bright"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
