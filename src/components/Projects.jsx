import React, { useState } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 relative bg-ivory-pure dark:bg-noir-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <span className="text-gold-dark dark:text-gold-bright font-mono text-xs font-semibold tracking-wider uppercase">
            04 — PROJECTS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-noir-primary dark:text-ivory-pure mt-1">
            Featured Projects
          </h2>
          <p className="text-ivory-muted dark:text-[#B5B5B5] text-sm mt-2 max-w-xl">
            Full-stack AI-powered web applications built with Next.js, TypeScript, Node.js, Supabase, and Google Gemini API.
          </p>
          <div className="w-12 h-1 bg-gold-primary dark:bg-gold-bright rounded mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project) => {
            const cardContent = (
              <>
                {/* Image area */}
                <div className="relative aspect-video bg-ivory-gray dark:bg-noir-primary overflow-hidden border-b border-ivory-border dark:border-noir-surface">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-ivory-pure/95 dark:bg-noir-deep/95 backdrop-blur-md px-3 py-1 rounded-full border border-gold-primary/40 dark:border-gold-bright/35 text-[11px] font-mono text-gold-dark dark:text-gold-bright font-medium shadow-sm">
                    {project.typeBadge}
                  </div>
                  {project.emphasis && (
                    <div className="absolute top-3 right-3 bg-gold-primary dark:bg-gold-bright text-noir-primary px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow">
                      {project.emphasis}
                    </div>
                  )}
                  {project.demoUrl && (
                    <div className="absolute inset-0 bg-noir-deep/0 group-hover:bg-noir-deep/20 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 px-4 py-2 bg-gold-primary dark:bg-gold-bright text-noir-primary text-xs font-semibold rounded-lg shadow-lg">
                        <ExternalLink className="w-3.5 h-3.5" /> Open Live Site
                      </span>
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="p-6 space-y-4 flex-1">
                  <div>
                    <h3 className="text-xl font-bold text-noir-primary dark:text-ivory-pure group-hover:text-gold-dark dark:group-hover:text-gold-bright transition-colors flex items-center gap-2">
                      <span>{project.title}</span>
                      {project.demoUrl && (
                        <ExternalLink className="w-4 h-4 text-gold-dark dark:text-gold-bright opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      )}
                    </h3>
                    <p className="text-xs font-mono text-ivory-muted dark:text-[#999999] mt-1">{project.subtitle}</p>
                  </div>
                  <p className="text-noir-secondary dark:text-ivory-border text-sm leading-relaxed">
                    {project.longDescription}
                  </p>
                  <div className="space-y-1.5 text-xs text-ivory-muted dark:text-[#B5B5B5]">
                    {project.keyFeatures.slice(0, 3).map((f, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-primary dark:bg-gold-bright shrink-0" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="p-6 pt-0 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-ivory-gray dark:bg-noir-secondary text-gold-dark dark:text-gold-bright border border-ivory-border dark:border-noir-surface">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-ivory-border dark:border-noir-surface flex items-center justify-between">
                    <button
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSelectedProject(project); }}
                      className="flex items-center gap-1.5 text-xs font-semibold text-gold-dark dark:text-gold-bright hover:underline font-mono group/btn focus:outline-none focus:ring-2 focus:ring-gold-primary dark:focus:ring-gold-bright rounded"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 text-ivory-muted dark:text-[#B5B5B5] hover:text-gold-dark dark:hover:text-gold-bright transition-colors" aria-label="GitHub Repository">
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg btn-gold-primary" aria-label={`Live Demo for ${project.title}`}>
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </>
            );

            return project.demoUrl ? (
              <a
                key={project.id}
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl overflow-hidden flex flex-col group hover:-translate-y-1.5 transition-all duration-300 ring-1 ring-gold-primary/35 dark:ring-gold-bright/30 cursor-pointer"
                aria-label={`Open ${project.title} live site`}
              >
                {cardContent}
              </a>
            ) : (
              <div
                key={project.id}
                className="glass-card rounded-2xl overflow-hidden flex flex-col group hover:-translate-y-1.5 transition-all duration-300"
              >
                {cardContent}
              </div>
            );
          })}
        </div>

        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}

      </div>
    </section>
  );
}
