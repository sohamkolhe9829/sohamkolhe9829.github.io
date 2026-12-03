import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden border-b border-white/10 bg-subtle-grid"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[360px] rounded-full bg-gradient-to-tr from-violet-600/15 via-blue-600/10 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-8"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-white/10 text-xs font-medium text-zinc-300 mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>{profile.tagline}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-zinc-50 leading-[1.1]">
              {profile.hero.headline}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              {profile.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-600/20 transition-all"
              >
                {profile.hero.primaryCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-white/10 hover:border-white/20 transition-all"
              >
                {profile.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-violet-400" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="text-zinc-700" aria-hidden="true">•</span>
              <div className="flex items-center gap-1 sm:gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="min-h-[44px] px-2.5 inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="min-h-[44px] px-2.5 inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="min-h-[44px] px-2.5 inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-4"
          >
            <div className="rounded-2xl bg-zinc-900/80 border border-white/10 p-6 shadow-2xl">
              <div className="flex items-center gap-4">
                <img
                  src={profile.profileImage}
                  alt={`${profile.name} — Flutter Developer`}
                  width="72"
                  height="72"
                  className="w-18 h-18 rounded-2xl object-cover border border-white/15 shrink-0"
                />
                <div>
                  <p className="text-base font-semibold text-zinc-50">{profile.name}</p>
                  <p className="text-xs text-violet-400 font-medium mt-0.5">
                    Flutter &amp; Mobile Engineer
                  </p>
                  <p className="text-xs text-zinc-400 mt-1">Android • iOS • Firebase</p>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-white/10 space-y-3 text-xs text-zinc-300">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Experience</span>
                  <span className="font-mono-tech text-zinc-100">2+ Years Production</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Primary Stack</span>
                  <span className="font-mono-tech text-zinc-100">Flutter, Dart, BLoC</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Secondary</span>
                  <span className="font-mono-tech text-zinc-100">Swift, SwiftUI, UIKit</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Engagement</span>
                  <span className="inline-flex items-center gap-1 text-blue-400 font-medium">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Freelance &amp; Consulting
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Experience Statistics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-zinc-900/60 border border-white/10 p-5 hover:border-violet-500/30 transition-colors"
            >
              <p className="text-2xl font-semibold tracking-tight text-zinc-50">{stat.value}</p>
              <p className="text-sm font-medium text-zinc-200 mt-1">{stat.label}</p>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
