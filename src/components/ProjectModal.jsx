import React, { useEffect } from 'react';
import { X, CheckCircle2, User, Github, ExternalLink } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/75 dark:bg-black/85 backdrop-blur-sm"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-ivory-pure dark:bg-noir-charcoal border border-ivory-border dark:border-noir-surface rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-left p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between border-b border-ivory-border dark:border-noir-surface pb-4">
          <div>
            <span className="px-3 py-1 text-xs font-mono rounded-full bg-gold-pale dark:bg-gold-dark-tint text-gold-dark dark:text-gold-bright border border-gold-primary/30 dark:border-gold-bright/30 inline-block mb-2">
              {project.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-noir-primary dark:text-ivory-pure">{project.title}</h3>
            <p className="text-sm font-mono text-ivory-muted dark:text-[#999999] mt-1">{project.subtitle}</p>
          </div>
          <button onClick={onClose}
            className="p-2 rounded-xl text-ivory-muted dark:text-[#B5B5B5] hover:text-noir-primary dark:hover:text-ivory-pure bg-ivory-gray dark:bg-noir-secondary hover:bg-ivory-border dark:hover:bg-noir-surface transition-colors focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright"
            aria-label="Close Project Modal">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image */}
        <div className="rounded-xl overflow-hidden border border-ivory-border dark:border-noir-surface max-h-[260px] bg-ivory-gray dark:bg-noir-deep">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </div>

        {/* Description */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono uppercase tracking-wider text-ivory-muted dark:text-[#999999] font-bold">Project Overview</h4>
          <p className="text-noir-secondary dark:text-ivory-border text-sm sm:text-base leading-relaxed">{project.longDescription}</p>
        </div>

        {/* Contribution */}
        <div className="space-y-3 p-4 rounded-xl bg-ivory-soft dark:bg-noir-primary border border-ivory-border dark:border-noir-surface">
          <div className="flex items-center gap-2 text-gold-dark dark:text-gold-bright font-bold text-sm">
            <User className="w-4 h-4" />
            <span>My Contribution &amp; Role</span>
          </div>
          <p className="text-xs sm:text-sm text-noir-secondary dark:text-ivory-border">{project.contribution}</p>
        </div>

        {/* Roles (construction project) */}
        {project.rolesSupported && (
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ivory-muted dark:text-[#999999] font-bold">Supported Organizational Roles:</h4>
            <div className="flex flex-wrap gap-2">
              {project.rolesSupported.map((role, i) => (
                <span key={i} className="px-3 py-1 rounded-lg bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/35 dark:border-gold-bright/30 text-gold-dark dark:text-gold-bright text-xs font-medium">
                  {role}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-ivory-muted dark:text-[#999999] font-bold">Key Features:</h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-noir-secondary dark:text-ivory-border">
            {project.keyFeatures.map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-dark dark:text-gold-bright shrink-0 mt-0.5" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-ivory-muted dark:text-[#999999] font-bold">Technologies Used:</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, i) => (
              <span key={i} className="px-3 py-1 text-xs font-mono rounded-lg bg-gold-pale dark:bg-gold-dark-tint text-gold-dark dark:text-gold-bright border border-gold-primary/30 dark:border-gold-bright/30">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-ivory-border dark:border-noir-surface flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                className="btn-noir-secondary flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl">
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer"
                className="btn-gold-primary flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl">
                <ExternalLink className="w-3.5 h-3.5" /> Live Demo
              </a>
            )}
          </div>
          <button onClick={onClose}
            className="btn-noir-secondary px-5 py-2.5 font-semibold text-xs rounded-xl">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
