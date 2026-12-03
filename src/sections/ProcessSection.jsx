import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { processSteps } from '../data/services';

export function ProcessSection() {
  return (
    <section id="process" className="py-20 sm:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Development Process"
          title="Predictable delivery from kickoff to launch."
          description="A structured engineering workflow designed to keep founders and product teams aligned at every milestone."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.24) }}
              className="rounded-2xl bg-zinc-900/60 border border-white/10 p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono-tech text-xs font-semibold text-violet-400">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-semibold text-zinc-100 mt-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
