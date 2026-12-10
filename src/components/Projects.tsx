import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
      className="bg-[#0E1014] py-20 text-[#F5F5F3] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={content.projects.eyebrow}
            title={content.projects.title}
            subtitle={content.projects.subtitle}
            titleId="projects-heading"
            theme="dark"
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={content.projects.eyebrow}
          className="mb-10 flex flex-wrap gap-2 border-b border-white/10 pb-6"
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
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  isSelected
                    ? 'border-[#F5F5F3] bg-[#F5F5F3] text-[#0E1014]'
                    : 'border-white/15 bg-transparent text-[#9CA3AF] hover:border-white/35 hover:text-[#F5F5F3]'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`font-mono text-[11px] ${
                    isSelected ? 'text-[#525866]' : 'text-[#6B7280]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Obsidian Gallery Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isFeatured = selectedCategory === 'all' && idx === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151820] p-6 transition-colors duration-200 hover:border-white/30 sm:p-8 ${
                  isFeatured ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#60A5FA]">
                        {project.index}
                      </span>
                      <span className="font-mono text-xs text-[#9CA3AF]">
                        {project.categoryLabel}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#6B7280]">
                      {project.role}
                    </span>
                  </div>

                  <div
                    className={
                      isFeatured ? 'mt-6 grid gap-6 lg:grid-cols-12 lg:gap-8' : 'mt-6'
                    }
                  >
                    <div className={isFeatured ? 'lg:col-span-7' : ''}>
                      <h3 className="font-display text-xl font-semibold leading-snug text-[#F5F5F3] sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                        {project.description}
                      </p>
                    </div>

                    <div
                      className={`${
                        isFeatured ? 'lg:col-span-5 lg:mt-0' : 'mt-5'
                      } rounded-xl border border-white/10 bg-[#0E1014] p-4`}
                    >
                      <p className="font-mono text-[10px] tracking-widest text-[#60A5FA] uppercase">
                        {content.projects.architecturalLabel}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#D1D5DB]">
                        {project.architecturalHighlight}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#0E1014] px-2.5 py-1 font-mono text-[11px] text-[#D1D5DB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProjectId(project.id)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-[#F5F5F3] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                  >
                    <span>{content.projects.detailButtonLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
      />
    </section>
  );
}
