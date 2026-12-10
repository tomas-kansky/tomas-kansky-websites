import { Cloud, Cpu, Database, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { TechDomainKey } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const DOMAIN_ICONS: Record<TechDomainKey, typeof Cloud> = {
  salesforce: Cloud,
  ai: Cpu,
  backend: Database,
  devops: Wrench,
};

export function TechStack() {
  const { content } = useLanguage();

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="border-b border-[#1E293B]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={content.techStack.sectionIndex}
          eyebrow={content.techStack.eyebrow}
          title={content.techStack.title}
          subtitle={content.techStack.subtitle}
          titleId="tech-stack-heading"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {content.techStack.domains.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.key];
            return (
              <div
                key={domain.key}
                className="rounded-2xl border border-[#1E293B] bg-[#0F1626] p-6 transition-colors hover:border-[#38BDF8]/35"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#F8FAFC]">
                      {domain.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {domain.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {domain.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-[#1E293B] bg-[#0B0F19] px-3 py-1.5 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
