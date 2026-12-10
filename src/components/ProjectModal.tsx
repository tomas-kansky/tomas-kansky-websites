import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { content } = useLanguage();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const labels = content.projects.modalLabels;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#050608]/80 backdrop-blur-sm transition-opacity"
      />

      {/* Modal panel */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#151820] p-6 text-[#F5F5F3] shadow-2xl shadow-black/70 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-[#60A5FA]">{project.index}</span>
              <span className="text-[#6B7280]">/</span>
              <span className="text-[#9CA3AF]">{project.categoryLabel}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-3 font-display text-xl font-semibold tracking-tight text-[#F5F5F3] sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#9CA3AF]">
              <span className="font-mono text-xs text-[#6B7280] uppercase">
                {labels.role}:{' '}
              </span>
              {project.role}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={content.a11y.closeModal}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0E1014] text-[#9CA3AF] transition-colors hover:border-white/40 hover:text-[#F5F5F3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <div className="rounded-xl border border-white/10 bg-[#0E1014] p-4 sm:p-5">
            <p className="font-mono text-[11px] tracking-widest text-[#60A5FA] uppercase">
              {labels.challenge}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">
              {project.detail.challenge}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0E1014] p-4 sm:p-5">
            <p className="font-mono text-[11px] tracking-widest text-[#60A5FA] uppercase">
              {labels.architecture}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">
              {project.detail.architecture}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-widest text-[#9CA3AF] uppercase">
              {labels.outcomes}
            </p>
            <ul className="mt-3 space-y-2.5">
              {project.detail.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5F5F3]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-widest text-[#9CA3AF] uppercase">
              {labels.techStack}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-[#0E1014] px-2.5 py-1 font-mono text-xs text-[#F5F5F3]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          {project.detail.externalLink ? (
            <a
              href={project.detail.externalLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F3] px-4 py-2 text-xs font-medium text-[#0E1014] transition-colors hover:bg-[#60A5FA] hover:text-[#0E1014]"
            >
              <span>{project.detail.externalLink.label}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#F5F5F3] transition-colors hover:border-white/40"
          >
            {labels.close}
          </button>
        </div>
      </div>
    </div>
  );
}
