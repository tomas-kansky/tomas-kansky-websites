import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getProjectPath, useRouter } from '../context/RouterContext';
import type { ProjectCategoryKey } from '../types/portfolio';
import { ProjectDiagram } from './ProjectDiagram';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const { language, content } = useLanguage();
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryKey>('all');

  const filteredProjects =
    selectedCategory === 'all'
      ? content.projects.items
      : content.projects.items.filter((project) => project.category === selectedCategory);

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
        <SectionHeader
          eyebrow={content.projects.eyebrow}
          title={content.projects.title}
          subtitle={content.projects.subtitle}
          titleId="projects-heading"
          theme="dark"
        />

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
            const projectUrl = getProjectPath(project.slug, language);
            const firstExternalLink = project.externalLinks?.[0];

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
                      {project.period}
                    </span>
                  </div>

                  <div
                    className={
                      isFeatured ? 'mt-6 grid gap-6 lg:grid-cols-12 lg:gap-8' : 'mt-6'
                    }
                  >
                    <div className={isFeatured ? 'lg:col-span-7' : ''}>
                      <h3 className="font-display text-xl font-semibold leading-snug text-[#F5F5F3] sm:text-2xl">
                        <a
                          href={projectUrl}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(projectUrl);
                          }}
                          className="transition-colors hover:text-[#60A5FA]"
                        >
                          {project.title}
                        </a>
                      </h3>

                      <p className="mt-1.5 font-mono text-xs text-[#9CA3AF]">
                        {project.role}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                        {project.description}
                      </p>
                    </div>

                    <div className={isFeatured ? 'lg:col-span-5' : 'mt-5'}>
                      <ProjectDiagram slug={project.slug} compact />
                      <p className="mt-3 text-xs leading-relaxed text-[#CBD5E1]">
                        <span className="font-mono text-[10px] tracking-wider text-[#60A5FA] uppercase">
                          {content.projects.architecturalLabel}:{' '}
                        </span>
                        {project.architecturalHighlight}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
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

                  <div className="flex flex-wrap items-center gap-2.5">
                    {firstExternalLink && (
                      <a
                        href={firstExternalLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-[#9CA3AF] transition-colors hover:border-white/40 hover:text-[#F5F5F3]"
                      >
                        <span>{firstExternalLink.label}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}

                    <a
                      href={projectUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(projectUrl);
                      }}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F5F5F3] px-4 py-1.5 text-xs font-medium text-[#0E1014] transition-colors hover:bg-[#60A5FA]"
                    >
                      <span>{content.projects.detailButtonLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
