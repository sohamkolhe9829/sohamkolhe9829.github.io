import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle, MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Flutter App Development',
    message: '',
    _gotcha: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (formData.name.trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 15) {
      return 'Please share a few details about your project (at least 15 characters).';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData._gotcha) {
      // Honeypot triggered — silently succeed without submitting
      setStatus('success');
      return;
    }

    const validationError = validate();
    if (validationError) {
      setStatus('error');
      setErrorMessage(validationError);
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(profile.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          projectType: formData.projectType,
          message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          projectType: 'Flutter App Development',
          message: '',
          _gotcha: '',
        });
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Could not send via the form right now. Please email me directly using the button below.'
      );
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Freelance Inquiry: ${formData.projectType}`
  )}&body=${encodeURIComponent(
    `Hi Soham,\n\nName: ${formData.name}\nProject details:\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build your next mobile product."
          description="Available for freelance Flutter development, MVP builds, and technical collaborations. Send a brief below or reach out directly via email."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-2xl bg-zinc-900/70 border border-white/10 p-6 space-y-5">
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-wider text-violet-400">
                  Direct Channels
                </p>
                <h3 className="text-lg font-semibold text-zinc-100 mt-1">
                  Start a conversation
                </h3>
                <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">
                  Share your app idea, timeline, or technical challenge. I typically respond within 24 hours.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-950/80 border border-white/10 hover:border-violet-500/40 transition-colors"
                >
                  <Mail className="w-5 h-5 text-violet-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">Email</p>
                    <p className="text-sm font-medium text-zinc-100 truncate">{profile.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-950/80 border border-white/10">
                  <MapPin className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-zinc-400">Location</p>
                    <p className="text-sm font-medium text-zinc-100">{profile.location}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-white/10 transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-white/10 transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl bg-zinc-900/70 border border-white/10 p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field for spam protection */}
              <input
                type="text"
                name="_gotcha"
                value={formData._gotcha}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300 mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-type" className="block text-xs font-medium text-zinc-300 mb-2">
                  Project Type
                </label>
                <select
                  id="contact-type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm text-zinc-100 focus:border-violet-500 transition-colors"
                >
                  <option value="Flutter App Development">Flutter App Development (Android &amp; iOS)</option>
                  <option value="Startup MVP">Startup MVP Build</option>
                  <option value="API / Firebase / AI Integration">API, Firebase, Supabase or AI Integration</option>
                  <option value="Debugging & Release Automation">App Debugging, Maintenance &amp; Play Store Release</option>
                  <option value="Other Collaboration">Other Technical Collaboration</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-2">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your app idea, current stage, and target timeline..."
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-violet-500 transition-colors resize-y"
                />
              </div>

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/25 text-xs text-red-200"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-200"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" aria-hidden="true" />
                  <span>
                    Thank you! Your inquiry has been received. I will get back to you shortly.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                </button>

                <a
                  href={mailtoHref}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-medium text-zinc-300 hover:text-white border border-white/10 hover:border-white/20 transition-colors"
                >
                  Or open in Email App
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
