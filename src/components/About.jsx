import React from 'react';
import { Award, CheckCircle, MapPin, Building2, Calendar } from 'lucide-react';
import { aboutData, personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-20 relative bg-ivory-soft dark:bg-noir-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <span className="text-gold-dark dark:text-gold-bright font-mono text-xs font-semibold tracking-wider uppercase">
            {aboutData.subtitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-noir-primary dark:text-ivory-pure mt-1">
            {aboutData.heading}
          </h2>
          <div className="w-12 h-1 bg-gold-primary dark:bg-gold-bright rounded mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Bio */}
          <div className="lg:col-span-7 space-y-5 text-noir-secondary dark:text-ivory-border leading-relaxed">
            {aboutData.bio.map((paragraph, idx) => (
              <p key={idx} className="text-base sm:text-lg">{paragraph}</p>
            ))}

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 font-medium text-noir-primary dark:text-ivory-pure text-sm">
              {[
                'Problem Solving & Logic',
                'Independent Web Development',
                'Team System Collaboration',
                'Continuous Learning Mindset',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 p-3 rounded-lg bg-ivory-pure dark:bg-noir-charcoal border border-ivory-border dark:border-noir-surface">
                  <CheckCircle className="w-4 h-4 text-gold-dark dark:text-gold-bright shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Info Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="glass-card p-6 rounded-2xl space-y-2">
              <div className="w-10 h-10 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/30 dark:border-gold-bright/30 flex items-center justify-center text-gold-dark dark:text-gold-bright">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-ivory-muted dark:text-[#999999] uppercase tracking-wider block">Degree</span>
              <p className="font-bold text-noir-primary dark:text-ivory-pure text-base">BSc Information Technology</p>
              <p className="text-xs text-ivory-muted dark:text-[#B5B5B5]">Jimma University</p>
            </div>

            <div className="glass-card p-6 rounded-2xl space-y-2 border-gold-primary/40 dark:border-gold-bright/35 bg-gold-pale dark:bg-gold-dark-tint">
              <div className="w-10 h-10 rounded-xl bg-ivory-pure dark:bg-noir-charcoal border border-gold-primary/40 dark:border-gold-bright/30 flex items-center justify-center text-gold-dark dark:text-gold-bright">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-gold-dark dark:text-gold-bright uppercase tracking-wider block font-bold">Academic Distinction</span>
              <p className="font-extrabold text-2xl text-gold-dark dark:text-gold-bright">3.78 / 4.00</p>
              <p className="text-xs text-ivory-muted dark:text-[#B5B5B5]">Cumulative GPA</p>
            </div>

            <div className="glass-card p-6 rounded-2xl space-y-2">
              <div className="w-10 h-10 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/30 dark:border-gold-bright/30 flex items-center justify-center text-gold-dark dark:text-gold-bright">
                <Calendar className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-ivory-muted dark:text-[#999999] uppercase tracking-wider block">Graduation</span>
              <p className="font-bold text-noir-primary dark:text-ivory-pure text-base">Class of 2026</p>
              <p className="text-xs text-ivory-muted dark:text-[#B5B5B5]">Jimma, Ethiopia</p>
            </div>

            <div className="glass-card p-6 rounded-2xl space-y-2">
              <div className="w-10 h-10 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/30 dark:border-gold-bright/30 flex items-center justify-center text-gold-dark dark:text-gold-bright">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-ivory-muted dark:text-[#999999] uppercase tracking-wider block">Current Location</span>
              <p className="font-bold text-noir-primary dark:text-ivory-pure text-base">{personalInfo.location}</p>
              <p className="text-xs text-ivory-muted dark:text-[#B5B5B5]">Open to Remote / Onsite</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
