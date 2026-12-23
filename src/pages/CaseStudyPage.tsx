import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ShieldAlert,
} from 'lucide-react';
import { ProjectDiagram } from '../components/ProjectDiagram';
import { useLanguage } from '../context/LanguageContext';
import { getProjectPath, useRouter } from '../context/RouterContext';
import type { DiagramSlug } from '../types/portfolio';

interface CaseStudyPageProps {
  slug: DiagramSlug;
}

export function CaseStudyPage({ slug }: CaseStudyPageProps) {
  const { language, content } = useLanguage();
  const { navigate, navigateToSection } = useRouter();
  const [linkCopied, setLinkCopied] = useState(false);

  const items = content.projects.items;
  const currentIndex = items.findIndex((p) => p.slug === slug);
  const project = items[currentIndex] ?? items[0];
  const prevProject = items[(currentIndex - 1 + items.length) % items.length];
  const nextProject = items[(currentIndex + 1) % items.length];
  const labels = content.projects.caseStudyLabels;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <article className="bg-[#0E1014] text-[#F5F5F3]">
      <div className="mx-auto max-w-5xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16 lg:px-8">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <button
            type="button"
            onClick={() => navigateToSection('projects')}
            className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs text-[#9CA3AF] transition-colors hover:text-[#F5F5F3]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{labels.backToProjects}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#151820] px-3.5 py-1.5 font-mono text-xs text-[#F5F5F3] transition-colors hover:border-[#60A5FA]"
          >
            {linkCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span className="text-[#60A5FA]">{labels.linkCopied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" />
                <span>{labels.copyLink}</span>
              </>
            )}
          </button>
        </div>

        {/* Header */}
        <header className="mt-10">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="text-[#60A5FA]">{project.index}</span>
            <span className="text-[#6B7280]">/</span>
            <span className="text-[#9CA3AF]">{project.categoryLabel}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F3] sm:text-5xl sm:leading-[1.1]">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            {project.description}
          </p>

          {project.confidentialityNote && (
            <p className="mt-5 inline-flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-2.5 text-xs text-amber-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{project.confidentialityNote}</span>
            </p>
          )}
        </header>

        {/* Structured metadata grid */}
        <dl className="mt-10 grid gap-4 rounded-2xl border border-white/10 bg-[#151820] p-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-mono text-[10px] tracking-widest text-[#6B7280] uppercase">
              {labels.role}
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-[#F5F5F3]">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-widest text-[#6B7280] uppercase">
              {labels.period}
            </dt>
            <dd className="mt-1.5 font-mono text-sm text-[#60A5FA]">{project.period}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-widest text-[#6B7280] uppercase">
              {labels.teamContext}
            </dt>
            <dd className="mt-1.5 text-sm text-[#D1D5DB]">{project.teamContext}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-widest text-[#6B7280] uppercase">
              {labels.scale}
            </dt>
            <dd className="mt-1.5 text-sm text-[#D1D5DB]">{project.scale}</dd>
          </div>
        </dl>

        {/* Architecture Diagram */}
        <div className="mt-10">
          <p className="mb-3 font-mono text-xs tracking-widest text-[#60A5FA] uppercase">
            {labels.diagramLabel}
          </p>
          <ProjectDiagram slug={project.slug} />
        </div>

        {/* Narrative sections */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section>
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F3]">
                {labels.challenge}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#D1D5DB]">
                {project.detail.challenge}
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F3]">
                {labels.constraints}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.detail.constraints.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D1D5DB]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F3]">
                {labels.decisions}
              </h2>
              <ol className="mt-4 space-y-3">
                {project.detail.decisions.map((decision, idx) => (
                  <li
                    key={decision}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#151820] p-4 text-sm leading-relaxed text-[#D1D5DB]"
                  >
                    <span className="font-mono text-xs text-[#60A5FA]">
                      0{idx + 1}
                    </span>
                    <span>{decision}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F3]">
                {labels.architecture}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#D1D5DB]">
                {project.detail.architecture}
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F3]">
                {labels.outcomes}
              </h2>
              <ul className="mt-4 space-y-3">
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
            </section>
          </div>

          {/* Right sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-[#151820] p-5">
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

            {project.externalLinks && project.externalLinks.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#151820] p-5">
                <p className="font-mono text-[11px] tracking-widest text-[#9CA3AF] uppercase">
                  {labels.links}
                </p>
                <div className="mt-3 space-y-2">
                  {project.externalLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-white/15 bg-[#0E1014] px-3.5 py-2.5 text-xs font-medium text-[#F5F5F3] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-[#60A5FA]/30 bg-[#172033] p-5">
              <h3 className="font-display text-lg font-semibold text-[#F5F5F3]">
                {labels.ctaHeading}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                {labels.ctaText}
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#F5F5F3] px-4 py-2.5 text-xs font-semibold text-[#0E1014] transition-colors hover:bg-[#60A5FA]"
              >
                {labels.ctaButton}
              </a>
            </div>
          </aside>
        </div>

        {/* Prev / Next navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-16 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
        >
          <a
            href={getProjectPath(prevProject.slug, language)}
            onClick={(e) => {
              e.preventDefault();
              navigate(getProjectPath(prevProject.slug, language));
            }}
            className="group rounded-2xl border border-white/10 bg-[#151820] p-5 transition-colors hover:border-white/30"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9CA3AF]">
              <ArrowLeft className="h-3 w-3" />
              <span>{labels.prevProject}</span>
            </span>
            <p className="mt-2 font-display text-base font-semibold text-[#F5F5F3] group-hover:text-[#60A5FA]">
              {prevProject.title}
            </p>
          </a>

          <a
            href={getProjectPath(nextProject.slug, language)}
            onClick={(e) => {
              e.preventDefault();
              navigate(getProjectPath(nextProject.slug, language));
            }}
            className="group rounded-2xl border border-white/10 bg-[#151820] p-5 text-right transition-colors hover:border-white/30"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9CA3AF]">
              <span>{labels.nextProject}</span>
              <ArrowRight className="h-3 w-3" />
            </span>
            <p className="mt-2 font-display text-base font-semibold text-[#F5F5F3] group-hover:text-[#60A5FA]">
              {nextProject.title}
            </p>
          </a>
        </nav>
      </div>
    </article>
  );
}
