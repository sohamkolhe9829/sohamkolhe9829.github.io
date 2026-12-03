import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { experiences } from '../data/experience';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional timeline."
          description="2+ years of progressive mobile engineering across enterprise client delivery, agency product teams, and startups."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-white/10 space-y-8">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
              className="relative rounded-2xl bg-zinc-900/60 border border-white/10 p-6 hover:border-white/20 transition-colors"
            >
              {/* Timeline node */}
              <span
                className={`absolute -left-[31px] sm:-left-[39px] top-7 h-3.5 w-3.5 rounded-full border-2 border-zinc-950 ${
                  index === 0 ? 'bg-violet-500 ring-4 ring-violet-500/20' : 'bg-zinc-600'
                }`}
                aria-hidden="true"
              />

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-zinc-100">{exp.role}</h3>
                    {index === 0 && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-violet-500/15 text-violet-300 border border-violet-500/25">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-blue-400 mt-0.5 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                    {exp.company}
                  </p>
                </div>

                <div className="text-xs text-zinc-400 sm:text-right shrink-0">
                  <p className="font-mono-tech text-zinc-300">{exp.period}</p>
                  <p className="mt-0.5 inline-flex items-center gap-1 sm:justify-end">
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    {exp.location}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm text-zinc-300 leading-relaxed">{exp.summary}</p>

              <ul className="mt-3 space-y-1.5">
                {exp.highlights.map((item) => (
                  <li key={item} className="text-sm text-zinc-400 flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400 mt-2 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-800/80 text-zinc-300 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
