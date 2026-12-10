import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectCategoryKey, ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const { content } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryKey>('all');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const filteredProjects =
    selectedCategory === 'all'
      ? content.projects.items
      : content.projects.items.filter((project) => project.category === selectedCategory);

  const activeProject: ProjectItem | null =
    content.projects.items.find((item) => item.id === activeProjectId) ?? null;

  const getCountForCategory = (category: ProjectCategoryKey) => {
    if (category === 'all') return content.projects.items.length;
    return content.projects.items.filter((item) => item.category === category).length;
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#1E293B]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={content.projects.sectionIndex}
          eyebrow={content.projects.eyebrow}
          title={content.projects.title}
          subtitle={content.projects.subtitle}
          titleId="projects-heading"
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={content.projects.eyebrow}
          className="mb-10 flex flex-wrap gap-2.5"
        >
          {content.projects.filters.map((filter) => {
            const isSelected = selectedCategory === filter.key;
            const count = getCountForCategory(filter.key);

            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(filter.key)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                  isSelected
                    ? 'border-[#38BDF8]/60 bg-[#38BDF8]/15 text-[#F8FAFC]'
                    : 'border-[#1E293B] bg-[#0F1626] text-[#94A3B8] hover:border-[#334155] hover:text-[#F8FAFC]'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                    isSelected
                      ? 'bg-[#38BDF8]/20 text-[#38BDF8]'
                      : 'bg-[#0B0F19] text-[#64748B]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#0F1626] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/40 hover:bg-[#131C31]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#38BDF8]">
                    {project.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-snug text-[#F8FAFC] transition-colors group-hover:text-[#7DD3FC]">
                  {project.title}
                </h3>

                <p className="mt-1.5 font-mono text-xs text-[#64748B]">{project.role}</p>

                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  {project.description}
                </p>

                {/* Architectural highlight snippet */}
                <div className="mt-5 rounded-xl border border-[#1E293B] bg-[#0B0F19]/75 p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#38BDF8] uppercase">
                    <Layers className="h-3 w-3" />
                    <span>{content.projects.architecturalLabel}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                    {project.architecturalHighlight}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#1E293B] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#1E293B] bg-[#0B0F19] px-2 py-0.5 font-mono text-[11px] text-[#94A3B8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProjectId(project.id)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:text-[#7DD3FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
                >
                  <span>{content.projects.detailButtonLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
      />
    </section>
  );
}
