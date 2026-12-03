import { motion } from 'framer-motion';
import {
  Smartphone,
  Rocket,
  Server,
  Database,
  Sparkles,
  Wrench,
  UploadCloud,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { services } from '../data/services';

const iconMap = {
  'flutter-apps': Smartphone,
  'mvp-development': Rocket,
  'backend-rest': Server,
  'firebase-supabase': Database,
  'ai-integrations': Sparkles,
  'debugging-maintenance': Wrench,
  'play-deployment': UploadCloud,
};

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="How I help teams ship mobile products."
          description="Focused freelance engineering for startups, product teams, and agencies needing dependable Flutter delivery."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => {
            const Icon = iconMap[service.id] || Smartphone;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
                className="rounded-2xl bg-zinc-900/60 border border-white/10 p-6 hover:border-violet-500/35 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-100">{service.title}</h3>
                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-5 pt-4 border-t border-white/10 space-y-1.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="text-xs text-zinc-300 flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-blue-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
