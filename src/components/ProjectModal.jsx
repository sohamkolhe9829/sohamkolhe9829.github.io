import { useEffect, useRef } from 'react';
import { X, ExternalLink, CheckCircle2, Smartphone } from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-zinc-900 border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-zinc-900/95 backdrop-blur-md border-b border-white/10">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-wider text-violet-400">
              {project.category}
            </p>
            <h3 id="project-modal-title" className="text-xl font-semibold text-zinc-50 mt-0.5">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
            <div className="md:col-span-2 rounded-xl overflow-hidden bg-zinc-950 border border-white/10 aspect-[4/5] flex items-center justify-center">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width="400"
                  height="500"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-6 text-center space-y-3">
                  <div className="mx-auto w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                    <Smartphone className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-zinc-200">{project.title}</p>
                  <p className="text-xs text-zinc-400">
                    Production mobile preview pending visual asset
                  </p>
                </div>
              )}
            </div>

            <div className="md:col-span-3 space-y-5">
              {project.badge && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-300 border border-violet-500/20">
                  {project.badge}
                </span>
              )}

              <div>
                <h4 className="text-xs font-mono-tech uppercase tracking-wider text-zinc-400 mb-1.5">
                  Overview
                </h4>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono-tech uppercase tracking-wider text-zinc-400 mb-1.5">
                  My Role
                </h4>
                <p className="text-sm text-zinc-200 leading-relaxed">{project.role}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono-tech uppercase tracking-wider text-zinc-400 mb-2">
                  Key Contributions
                </h4>
                <ul className="space-y-2">
                  {project.contribution.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2
                        className="w-4 h-4 text-blue-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-mono-tech uppercase tracking-wider text-zinc-400 mb-2.5">
                Main Features
              </h4>
              <ul className="space-y-1.5 text-sm text-zinc-300">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono-tech uppercase tracking-wider text-zinc-400 mb-2.5">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-800/80 text-zinc-200 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {(project.links.playStore || project.links.playStoreSecondary || project.links.appStore || project.links.github) && (
            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
              {project.links.playStore && (
                <a
                  href={project.links.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-violet-600 hover:bg-violet-500 text-white transition-colors"
                >
                  {project.links.playStoreLabel
                    ? `${project.links.playStoreLabel} (Google Play)`
                    : 'View on Google Play'}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {project.links.playStoreSecondary && (
                <a
                  href={project.links.playStoreSecondary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 transition-colors"
                >
                  {project.links.playStoreSecondaryLabel
                    ? `${project.links.playStoreSecondaryLabel} (Google Play)`
                    : 'Merchant App (Google Play)'}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {project.links.appStore && (
                <a
                  href={project.links.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 transition-colors"
                >
                  View on App Store
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 transition-colors"
                >
                  Source Repository
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
