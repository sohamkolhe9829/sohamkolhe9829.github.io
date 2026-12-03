import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Smartphone, Layers } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectModal } from '../components/ProjectModal';
import { projects } from '../data/projects';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const featuredProjects = projects.filter((p) => p.featured);
  const additionalProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Case Studies"
          title="Production apps & engineering highlights."
          description="Selected mobile applications across EdTech, EU-funded tourism, food discovery, and travel—detailing my actual role, architecture, and technical contributions."
        />

        {/* Featured 4 Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
              className="group rounded-2xl bg-zinc-900/70 border border-white/10 hover:border-violet-500/40 transition-all overflow-hidden flex flex-col"
            >
              {/* Visual Preview */}
              <div className="relative h-56 sm:h-64 bg-zinc-950 border-b border-white/10 overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width="600"
                    height="450"
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-violet-950/30">
                    <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-400 mb-3">
                      <Layers className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-semibold text-zinc-100">{project.title}</p>
                    <p className="text-xs text-zinc-400 mt-1 max-w-xs">
                      Dual Tourist &amp; Merchant production Flutter apps for Barcelona
                    </p>
                  </div>
                )}

                {project.badge && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-medium bg-zinc-950/85 backdrop-blur-md text-zinc-100 border border-white/15">
                    {project.badge}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tech text-xs uppercase tracking-wider text-violet-400">
                    {project.category}
                  </p>
                  <h3 className="text-xl font-semibold text-zinc-50 mt-1">{project.title}</h3>
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 rounded-xl bg-zinc-950/70 border border-white/5 p-3.5">
                    <p className="text-xs font-medium text-zinc-200">My Contribution</p>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {project.contribution[0]}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-800/80 text-zinc-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors cursor-pointer"
                  >
                    Read Case Study
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.links.playStore && (
                      <a
                        href={project.links.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white px-3.5 py-2 rounded-lg bg-zinc-800/80 border border-white/10 transition-colors"
                      >
                        {project.links.playStoreLabel || 'Play Store'}
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.links.playStoreSecondary && (
                      <a
                        href={project.links.playStoreSecondary}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white px-3.5 py-2 rounded-lg bg-zinc-800/80 border border-white/10 transition-colors"
                      >
                        {project.links.playStoreSecondaryLabel || 'Merchant App'}
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional & Early Work */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                Additional &amp; Early Mobile Projects
              </h3>
              <p className="text-sm text-zinc-400 mt-0.5">
                Additional shipped apps, freelance builds, and early-career marketplace work.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="min-h-[44px] self-start sm:self-auto px-4 py-2 rounded-lg text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 transition-colors cursor-pointer"
            >
              {showAll ? 'Hide Additional Projects' : `Show All (${additionalProjects.length})`}
            </button>
          </div>

          {showAll && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {additionalProjects.map((project) => (
                <article
                  key={project.id}
                  className="rounded-xl bg-zinc-900/60 border border-white/10 hover:border-white/20 transition-colors overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="h-36 bg-zinc-950 border-b border-white/10 overflow-hidden flex items-center justify-center">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width="400"
                          height="300"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center p-4">
                          <Smartphone className="w-6 h-6 text-zinc-500 mx-auto mb-1" aria-hidden="true" />
                          <span className="text-xs text-zinc-500">{project.title}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-violet-400">
                        {project.category}
                      </p>
                      <h4 className="text-base font-semibold text-zinc-100 mt-1">
                        {project.title}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-2 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-medium text-violet-400 hover:text-violet-300 cursor-pointer"
                    >
                      Details
                    </button>
                    {project.links.playStore && (
                      <a
                        href={project.links.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-white"
                      >
                        Play Store
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
