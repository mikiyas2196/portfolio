import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', 'bot-field': '' });
  const [formState, setFormState] = useState({ submitting: false, submitted: false, error: null });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData['bot-field']) return;

    setFormState({ submitting: true, submitted: false, error: null });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: `Portfolio Contact: ${formData.subject}`,
          _replyto: formData.email,
          _honey: formData['bot-field'],
          _template: 'table',
        }),
      });

      const result = await response.json();

      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'Failed to send message.');
      }

      setFormState({ submitting: false, submitted: true, error: null });
      setFormData({ name: '', email: '', subject: '', message: '', 'bot-field': '' });
    } catch (err) {
      setFormState({
        submitting: false,
        submitted: false,
        error: 'Could not send message right now. Please email me directly at ' + personalInfo.email,
      });
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-ivory-pure border border-ivory-border dark:border-noir-surface text-noir-deep caret-noir-deep text-sm focus:outline-none focus:border-gold-primary dark:focus:border-gold-bright focus:ring-1 focus:ring-gold-primary dark:focus:ring-gold-bright transition-all';

  return (
    <section id="contact" className="py-20 relative bg-ivory-pure dark:bg-noir-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <span className="text-gold-dark dark:text-gold-bright font-mono text-xs font-semibold tracking-wider uppercase">
            08 — CONTACT
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-noir-primary dark:text-ivory-pure mt-1">Let's Build Something</h2>
          <p className="text-ivory-muted dark:text-[#B5B5B5] text-sm mt-2 max-w-xl">Have a project, opportunity, or idea? I'd be happy to connect.</p>
          <div className="w-12 h-1 bg-gold-primary dark:bg-gold-bright rounded mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Direct contact */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-noir-primary dark:text-ivory-pure">Get In Touch</h3>
              <p className="text-noir-secondary dark:text-ivory-border text-sm sm:text-base leading-relaxed">
                Whether you have a full-stack job opening, an internship opportunity, a freelance project, or simply want to say hello, feel free to reach out directly.
              </p>
            </div>

            <div className="space-y-4">
              <a href={personalInfo.socialLinks.email}
                className="glass-card p-4 rounded-xl flex items-center gap-4 group transition-all">
                <div className="w-12 h-12 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/30 dark:border-gold-bright/30 flex items-center justify-center text-gold-dark dark:text-gold-bright group-hover:bg-gold-primary dark:group-hover:bg-gold-bright group-hover:text-noir-primary transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-ivory-muted dark:text-[#999999] block">Email Address</span>
                  <span className="text-sm font-semibold text-noir-primary dark:text-ivory-pure group-hover:text-gold-dark dark:group-hover:text-gold-bright transition-colors">
                    {personalInfo.email}
                  </span>
                </div>
              </a>

              <a href={personalInfo.socialLinks.phone}
                className="glass-card p-4 rounded-xl flex items-center gap-4 group transition-all">
                <div className="w-12 h-12 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/30 dark:border-gold-bright/30 flex items-center justify-center text-gold-dark dark:text-gold-bright group-hover:bg-gold-primary dark:group-hover:bg-gold-bright group-hover:text-noir-primary transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-ivory-muted dark:text-[#999999] block">Phone Number</span>
                  <span className="text-sm font-semibold text-noir-primary dark:text-ivory-pure group-hover:text-gold-dark dark:group-hover:text-gold-bright transition-colors">
                    {personalInfo.phone}
                  </span>
                </div>
              </a>

              <div className="glass-card p-4 rounded-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/30 dark:border-gold-bright/30 flex items-center justify-center text-gold-dark dark:text-gold-bright">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-ivory-muted dark:text-[#999999] block">Location</span>
                  <span className="text-sm font-semibold text-noir-primary dark:text-ivory-pure">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-xs font-mono text-ivory-muted dark:text-[#999999] block mb-3 uppercase tracking-wider">Social Accounts:</span>
              <div className="flex items-center gap-3">
                <a href={personalInfo.socialLinks.github} target="_blank" rel="noopener noreferrer"
                  className="btn-noir-secondary flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold hover:text-gold-dark dark:hover:text-gold-bright">
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                  className="btn-noir-secondary flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold hover:text-gold-dark dark:hover:text-gold-bright">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-noir-primary dark:text-ivory-pure mb-6">Send A Message</h3>

              {formState.submitted ? (
                <div className="p-6 rounded-xl bg-gold-pale dark:bg-gold-dark-tint border border-gold-primary/40 dark:border-gold-bright/40 text-center space-y-3" role="status">
                  <CheckCircle className="w-12 h-12 text-gold-dark dark:text-gold-bright mx-auto" />
                  <h4 className="text-lg font-bold text-noir-primary dark:text-ivory-pure">Thank You!</h4>
                  <p className="text-sm text-noir-secondary dark:text-ivory-border">Message sent successfully. I'll respond as soon as possible.</p>
                  <button onClick={() => setFormState({ submitting: false, submitted: false, error: null })}
                    className="btn-gold-primary mt-4 px-5 py-2.5 font-semibold text-xs rounded-lg">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="hidden">
                    <label>Don't fill this out: <input name="bot-field" value={formData['bot-field']} onChange={handleChange} /></label>
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono text-noir-secondary dark:text-[#B5B5B5] mb-1.5 font-medium">Your Name *</label>
                      <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-mono text-noir-secondary dark:text-[#B5B5B5] mb-1.5 font-medium">Your Email *</label>
                      <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono text-noir-secondary dark:text-[#B5B5B5] mb-1.5 font-medium">Subject *</label>
                    <input type="text" id="subject" name="subject" required value={formData.subject} onChange={handleChange} className={inputClass} />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono text-noir-secondary dark:text-[#B5B5B5] mb-1.5 font-medium">Your Message *</label>
                    <textarea id="message" name="message" required rows={5} value={formData.message} onChange={handleChange} className={`${inputClass} resize-none`} />
                  </div>

                  {formState.error && (
                    <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-500/50 text-red-800 dark:text-red-200 text-xs flex items-center gap-2" role="alert">
                      <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                      <span><strong>Error:</strong> {formState.error}</span>
                    </div>
                  )}

                  <button type="submit" disabled={formState.submitting}
                    className="btn-gold-primary w-full py-3.5 px-6 disabled:opacity-50 font-semibold rounded-xl flex items-center justify-center gap-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-dark dark:focus:ring-gold-bright">
                    {formState.submitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /><span>Sending...</span></>
                    ) : (
                      <><Send className="w-4 h-4" /><span>Send Message</span></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
