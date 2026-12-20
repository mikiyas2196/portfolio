import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-ivory-gray dark:bg-noir-deep border-t border-ivory-border dark:border-noir-surface py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-ivory-border dark:border-noir-surface">

          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-8 h-8 rounded-lg bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/40 dark:border-gold-bright/35 flex items-center justify-center font-extrabold text-gold-dark dark:text-gold-bright text-xs">
                {personalInfo.initials}
              </div>
              <span className="font-bold text-noir-primary dark:text-ivory-pure tracking-tight text-lg">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs font-mono text-ivory-muted dark:text-[#999999]">
              {personalInfo.title} • {personalInfo.location}
            </p>
          </div>

          <div className="flex items-center gap-4 text-ivory-muted dark:text-[#B5B5B5]">
            <a href={personalInfo.socialLinks.github} target="_blank" rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-ivory-pure dark:bg-noir-charcoal hover:text-gold-dark dark:hover:text-gold-bright hover:border-gold-primary dark:hover:border-gold-bright transition-colors border border-ivory-border dark:border-noir-surface"
              aria-label="GitHub Profile">
              <Github className="w-4 h-4" />
            </a>
            <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-ivory-pure dark:bg-noir-charcoal hover:text-gold-dark dark:hover:text-gold-bright hover:border-gold-primary dark:hover:border-gold-bright transition-colors border border-ivory-border dark:border-noir-surface"
              aria-label="LinkedIn Profile">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={personalInfo.socialLinks.email}
              className="p-2.5 rounded-xl bg-ivory-pure dark:bg-noir-charcoal hover:text-gold-dark dark:hover:text-gold-bright hover:border-gold-primary dark:hover:border-gold-bright transition-colors border border-ivory-border dark:border-noir-surface"
              aria-label="Send Email">
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button onClick={scrollToTop}
            className="btn-noir-secondary flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-xl hover:text-gold-dark dark:hover:text-gold-bright">
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory-muted dark:text-[#999999] font-mono gap-4 text-center">
          <p>© 2026 Mikiyas Sebsibe Taye. All rights reserved.</p>
          <p>Built with React, Vite &amp; Tailwind CSS • Deployed on Netlify</p>
        </div>
      </div>
    </footer>
  );
}
