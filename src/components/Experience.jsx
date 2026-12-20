import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative bg-ivory-soft dark:bg-noir-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <span className="text-gold-dark dark:text-gold-bright font-mono text-xs font-semibold tracking-wider uppercase">
            03 — EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-noir-primary dark:text-ivory-pure mt-1">
            Practical IT Experience
          </h2>
          <p className="text-ivory-muted dark:text-[#B5B5B5] text-sm mt-2 max-w-xl">
            Real-world software development work within academic ICT infrastructure.
          </p>
          <div className="w-12 h-1 bg-gold-primary dark:bg-gold-bright rounded mt-3" />
        </div>

        <div className="relative border-l-2 border-gold-primary/40 dark:border-gold-bright/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {experienceData.map((exp) => (
            <div key={exp.id} className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-10 h-10 rounded-full bg-ivory-pure dark:bg-noir-primary border-2 border-gold-primary dark:border-gold-bright flex items-center justify-center text-gold-dark dark:text-gold-bright group-hover:scale-110 group-hover:bg-gold-primary dark:group-hover:bg-gold-bright group-hover:text-noir-primary transition-all duration-300 shadow-md">
                <Briefcase className="w-4 h-4" />
              </div>

              <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ivory-border dark:border-noir-surface pb-4">
                  <div>
                    <span className="px-3 py-1 text-xs font-mono font-semibold rounded-full bg-gold-pale dark:bg-gold-dark-tint text-gold-dark dark:text-gold-bright border border-gold-primary/30 dark:border-gold-bright/30 inline-block mb-2">
                      {exp.type}
                    </span>
                    <h3 className="text-2xl font-bold text-noir-primary dark:text-ivory-pure">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-noir-secondary dark:text-ivory-border font-medium text-sm mt-1">
                      <Building className="w-4 h-4 text-gold-dark dark:text-gold-bright" />
                      <span>{exp.organization}</span>
                    </div>
                  </div>
                  <div className="space-y-1 text-left sm:text-right font-mono text-xs text-ivory-muted dark:text-[#B5B5B5]">
                    <div className="flex items-center sm:justify-end gap-1.5 text-gold-dark dark:text-gold-bright font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center sm:justify-end gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <p className="text-noir-secondary dark:text-ivory-border text-sm sm:text-base leading-relaxed">{exp.description}</p>

                <div className="space-y-2.5 pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-ivory-muted dark:text-[#999999] font-bold">Key Contributions &amp; Impact:</h4>
                  <ul className="space-y-2 text-sm text-noir-secondary dark:text-ivory-border">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-gold-dark dark:text-gold-bright shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-ivory-muted dark:text-[#999999] mr-2">Technologies:</span>
                  {exp.technologies.map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 text-xs font-mono rounded-md bg-ivory-gray dark:bg-noir-secondary text-noir-primary dark:text-ivory-border border border-ivory-border dark:border-noir-surface">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
