import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`max-w-2xl mb-12 md:mb-14 ${alignment}`}
    >
      {eyebrow && (
        <span className="font-mono-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-violet-400 mb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50 leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
