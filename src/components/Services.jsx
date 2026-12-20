import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { servicesData } from '../data/portfolioData';

export default function Services() {
  return (
    <section id="services" className="py-20 relative bg-ivory-soft dark:bg-noir-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-gold-dark dark:text-gold-bright font-mono text-xs font-semibold tracking-wider uppercase">
            07 — CAPABILITIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-noir-primary dark:text-ivory-pure mt-1">
            What I Can Build
          </h2>
          <p className="text-ivory-muted dark:text-[#B5B5B5] text-sm mt-2 max-w-xl">
            Practical development services tailored to web applications, business requirements, and client needs.
          </p>
          <div className="w-12 h-1 bg-gold-primary dark:bg-gold-bright rounded mt-3" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesData.map((service) => (
            <div key={service.number} className="glass-card p-8 rounded-2xl group hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-extrabold font-mono text-gold-dark dark:text-gold-bright opacity-85 group-hover:opacity-100 transition-opacity">
                    {service.number}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-ivory-gray dark:bg-noir-secondary border border-ivory-border dark:border-noir-surface flex items-center justify-center text-ivory-muted dark:text-[#B5B5B5] group-hover:bg-gold-primary dark:group-hover:bg-gold-bright group-hover:text-noir-primary group-hover:border-gold-primary transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-noir-primary dark:text-ivory-pure mb-3 group-hover:text-gold-dark dark:group-hover:text-gold-bright transition-colors">
                  {service.title}
                </h3>
                <p className="text-noir-secondary dark:text-ivory-border text-sm leading-relaxed">{service.description}</p>
              </div>
              <div className="pt-6 mt-6 border-t border-ivory-border dark:border-noir-surface flex items-center gap-2 text-xs font-mono text-ivory-muted dark:text-[#999999]">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-primary dark:bg-gold-bright" />
                <span>Production Ready Implementation</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
