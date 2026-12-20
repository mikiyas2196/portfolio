import React from 'react';
import { Code2, Server, Layers, Database, Sparkles, GitBranch, Check } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  const iconMap = { Code2, Server, Layers, Database, Sparkles, GitBranch };

  return (
    <section id="skills" className="py-20 relative bg-ivory-pure dark:bg-noir-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <span className="text-gold-dark dark:text-gold-bright font-mono text-xs font-semibold tracking-wider uppercase">
            02 — SKILLS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-noir-primary dark:text-ivory-pure mt-1">
            Technical Skills
          </h2>
          <p className="text-ivory-muted dark:text-[#B5B5B5] text-sm mt-2 max-w-xl">
            Core technologies and modern AI tools utilized across scalable full-stack web applications.
          </p>
          <div className="w-12 h-1 bg-gold-primary dark:bg-gold-bright rounded mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skill) => {
            const Icon = iconMap[skill.iconName] || Code2;
            return (
              <div key={skill.id} className="glass-card p-6 rounded-2xl group hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/30 dark:border-gold-bright/30 flex items-center justify-center text-gold-dark dark:text-gold-bright group-hover:bg-gold-primary dark:group-hover:bg-gold-bright group-hover:text-noir-primary group-hover:border-gold-primary transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-ivory-muted dark:text-[#B5B5B5] bg-ivory-gray dark:bg-noir-secondary px-2.5 py-1 rounded-md border border-ivory-border dark:border-noir-surface">
                      {skill.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-noir-primary dark:text-ivory-pure mb-2 group-hover:text-gold-dark dark:group-hover:text-gold-bright transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-noir-secondary dark:text-ivory-border text-sm leading-relaxed mb-4">
                    "{skill.description}"
                  </p>
                </div>
                <div className="pt-4 border-t border-ivory-border dark:border-noir-surface flex items-center gap-2 text-xs font-medium text-ivory-muted dark:text-[#999999]">
                  <Check className="w-3.5 h-3.5 text-gold-dark dark:text-gold-bright" />
                  <span>Core Technical Stack</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
