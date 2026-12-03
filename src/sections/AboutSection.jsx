import { motion } from 'framer-motion';
import { Award, Download } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={profile.about.heading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            {profile.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base text-zinc-300 leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-zinc-900/60 border border-white/10 p-4"
                >
                  <p className="font-mono-tech text-xs uppercase tracking-wider text-zinc-400">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-zinc-100 mt-1">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={profile.resumePath}
                download="Soham-Kolhe-Resume.pdf"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-white/10 hover:border-white/20 transition-colors"
              >
                <Download className="w-4 h-4 text-violet-400" aria-hidden="true" />
                Download Resume (PDF)
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 rounded-2xl bg-zinc-900/70 border border-white/10 p-6"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <Award className="w-5 h-5 text-violet-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-zinc-100">
                Key Achievements &amp; Credentials
              </h3>
            </div>
            <ul className="space-y-4">
              {profile.achievements.map((item) => (
                <li
                  key={item.title}
                  className="pb-4 last:pb-0 border-b last:border-b-0 border-white/10"
                >
                  <p className="text-sm font-medium text-zinc-100">{item.title}</p>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{item.subtitle}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
