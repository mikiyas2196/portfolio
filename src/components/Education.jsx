import React from 'react';
import { GraduationCap, Award, MapPin, Calendar, BookOpen, ShieldCheck } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 relative bg-ivory-soft dark:bg-noir-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-gold-dark dark:text-gold-bright font-mono text-xs font-semibold tracking-wider uppercase">
            05 — ACADEMICS &amp; CERTIFICATIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-noir-primary dark:text-ivory-pure mt-1">
            Education &amp; Certifications
          </h2>
          <p className="text-ivory-muted dark:text-[#B5B5B5] text-sm mt-2 max-w-xl">
            Formal university education in Information Technology alongside professional networking and security certifications.
          </p>
          <div className="w-12 h-1 bg-gold-primary dark:bg-gold-bright rounded mt-3" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 glass-card p-8 rounded-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/30 dark:border-gold-bright/30 flex items-center justify-center text-gold-dark dark:text-gold-bright">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 text-xs font-mono rounded-full bg-ivory-gray dark:bg-noir-secondary text-noir-secondary dark:text-ivory-border border border-ivory-border dark:border-noir-surface">
                  Degree Program
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-noir-primary dark:text-ivory-pure">{educationData.degree}</h3>
                <div className="flex flex-wrap items-center gap-4 text-noir-secondary dark:text-ivory-border text-sm font-medium mt-2">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-gold-dark dark:text-gold-bright" />
                    {educationData.institution}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gold-dark dark:text-gold-bright" />
                    {educationData.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-gold-dark dark:text-gold-bright" />
                    Graduation {educationData.graduationYear}
                  </span>
                </div>
              </div>
              <p className="text-noir-secondary dark:text-ivory-border text-sm leading-relaxed">
                Comprehensive training in software engineering, database management systems, networking, system analysis, and web technology applications.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/40 dark:border-gold-bright/35 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-gold-dark dark:text-gold-bright font-bold uppercase tracking-wider block">
                  Academic Performance
                </span>
                <span className="text-noir-secondary dark:text-ivory-border text-xs">Cumulative Grade Point Average</span>
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold text-gold-dark dark:text-gold-bright font-mono">
                {educationData.cgpa}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            {educationData.certifications.map((cert, idx) => (
              <div key={idx} className="glass-card p-6 sm:p-7 rounded-2xl flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/30 dark:border-gold-bright/30 flex items-center justify-center text-gold-dark dark:text-gold-bright">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 text-xs font-mono rounded-full bg-gold-pale dark:bg-gold-dark-tint text-gold-dark dark:text-gold-bright border border-gold-primary/30 dark:border-gold-bright/30">
                      Verified Credential
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-noir-primary dark:text-ivory-pure">{cert.title}</h3>
                    <p className="text-xs font-mono text-gold-dark dark:text-gold-bright mt-1">Issued by {cert.issuer}</p>
                  </div>
                  <p className="text-noir-secondary dark:text-ivory-border text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-ivory-gray dark:bg-noir-secondary border border-ivory-border dark:border-noir-surface flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-gold-dark dark:text-gold-bright shrink-0" />
                  <span className="text-xs text-noir-primary dark:text-ivory-border font-medium">
                    {cert.badgeText}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
