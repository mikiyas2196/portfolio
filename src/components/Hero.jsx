import React from 'react';
import { ArrowRight, Mail, Github, Linkedin, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden bg-ivory-pure dark:bg-noir-deep"
    >
      {/* Subtle restrained gold ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[360px] bg-gold-primary/[0.06] dark:bg-gold-primary/[0.07] blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Label badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/35 dark:border-gold-bright/30 text-gold-dark dark:text-gold-bright text-xs font-semibold uppercase tracking-widest mb-8">
          <span className="w-2 h-2 rounded-full bg-gold-primary dark:bg-gold-bright animate-pulse" />
          {personalInfo.title}
        </div>

        {/* Main headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-noir-primary dark:text-ivory-pure tracking-tight leading-[1.15] mb-6">
          Building practical web<br className="hidden sm:block" /> experiences with{' '}
          <span className="text-gold-dark dark:text-gold-bright">
            modern technologies.
          </span>
        </h1>

        {/* Supporting paragraph */}
        <p className="text-base sm:text-lg text-noir-secondary dark:text-ivory-border max-w-2xl mx-auto leading-relaxed mb-8">
          {personalInfo.summary}
        </p>

        {/* Quick highlights */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-ivory-muted dark:text-[#B5B5B5] mb-10">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-gold-dark dark:text-gold-bright" />
            <span>Jimma University IT Graduate (3.78 CGPA)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-gold-dark dark:text-gold-bright" />
            <span>React &amp; Laravel Specialist</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-gold-dark dark:text-gold-bright" />
            <span>CCNA Certified</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap justify-center items-center gap-4 mb-10">
          <a
            href="#projects"
            className="btn-gold-primary flex items-center gap-2 px-7 py-3.5 font-semibold rounded-xl hover:-translate-y-0.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-dark dark:focus:ring-gold-bright focus:ring-offset-2 dark:focus:ring-offset-noir-deep"
          >
            <span>View My Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="btn-noir-secondary flex items-center gap-2 px-7 py-3.5 font-semibold rounded-xl hover:-translate-y-0.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright"
          >
            <Mail className="w-4 h-4 text-gold-dark dark:text-gold-bright" />
            <span>Contact Me</span>
          </a>
        </div>

        {/* Social links */}
        <div className="flex justify-center items-center gap-4 text-ivory-muted dark:text-[#999999]">
          <span className="text-xs uppercase tracking-wider font-mono text-ivory-muted dark:text-[#999999]">Connect:</span>
          <a
            href={personalInfo.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 bg-ivory-soft dark:bg-noir-charcoal text-noir-secondary dark:text-ivory-border hover:text-gold-dark dark:hover:text-gold-bright border border-ivory-border dark:border-noir-surface rounded-lg hover:border-gold-primary dark:hover:border-gold-bright transition-all focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 bg-ivory-soft dark:bg-noir-charcoal text-noir-secondary dark:text-ivory-border hover:text-gold-dark dark:hover:text-gold-bright border border-ivory-border dark:border-noir-surface rounded-lg hover:border-gold-primary dark:hover:border-gold-bright transition-all focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.socialLinks.email}
            className="p-2.5 bg-ivory-soft dark:bg-noir-charcoal text-noir-secondary dark:text-ivory-border hover:text-gold-dark dark:hover:text-gold-bright border border-ivory-border dark:border-noir-surface rounded-lg hover:border-gold-primary dark:hover:border-gold-bright transition-all focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright"
            aria-label="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
