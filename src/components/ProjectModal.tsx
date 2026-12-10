import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, Target, X } from 'lucide-react';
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
        className="fixed inset-0 bg-[#050811]/80 backdrop-blur-sm transition-opacity"
      />

      {/* Modal panel */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#1E293B] bg-[#0F1626] p-6 shadow-2xl shadow-black/60 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#1E293B] pb-5">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#38BDF8]">
              {project.categoryLabel}
            </span>
            <h3
              id="project-modal-title"
              className="mt-3 text-xl font-semibold tracking-tight text-[#F8FAFC] sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#94A3B8]">
              <span className="font-mono text-xs text-[#64748B] uppercase">
                {labels.role}:{' '}
              </span>
              {project.role}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={content.a11y.closeModal}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#1E293B] bg-[#0B0F19] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Challenge */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B0F19]/70 p-4">
            <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#38BDF8] uppercase">
              <Target className="h-3.5 w-3.5" />
              <span>{labels.challenge}</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
              {project.detail.challenge}
            </p>
          </div>

          {/* Architecture */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B0F19]/70 p-4">
            <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#38BDF8] uppercase">
              <Layers className="h-3.5 w-3.5" />
              <span>{labels.architecture}</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
              {project.detail.architecture}
            </p>
          </div>

          {/* Key outcomes */}
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#64748B] uppercase">
              {labels.outcomes}
            </p>
            <ul className="mt-3 space-y-2.5">
              {project.detail.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F8FAFC]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Full Tech Stack */}
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#64748B] uppercase">
              {labels.techStack}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#1E293B] bg-[#0B0F19] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E293B] pt-5">
          {project.detail.externalLink ? (
            <a
              href={project.detail.externalLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 text-sm font-medium text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20"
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
            className="cursor-pointer rounded-lg border border-[#1E293B] bg-[#0B0F19] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/40"
          >
            {labels.close}
          </button>
        </div>
      </div>
    </div>
  );
}
