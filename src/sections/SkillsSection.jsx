import { motion } from 'framer-motion';
import { Smartphone } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { skillGroups, secondarySkills } from '../data/skills';

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Focused stack for production mobile delivery."
          description="Tools, architectures, and release workflows used across commercial Android and iOS builds."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.2) }}
              className="rounded-2xl bg-zinc-900/60 border border-white/10 p-6"
            >
              <h3 className="text-base font-semibold text-zinc-100">{group.title}</h3>
              <p className="text-xs text-zinc-400 mt-1">{group.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-950 text-zinc-200 border border-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Secondary / Native iOS Skills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-6 rounded-2xl bg-gradient-to-r from-zinc-900/80 via-zinc-900/70 to-blue-950/20 border border-white/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <Smartphone className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-100">{secondarySkills.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
                {secondarySkills.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {secondarySkills.items.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-500/10 text-blue-200 border border-blue-500/20"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
