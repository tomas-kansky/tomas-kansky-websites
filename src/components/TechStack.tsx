import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './SectionHeader';

export function TechStack() {
  const { content } = useLanguage();

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="border-b border-[#E4E4DE] bg-[#F7F7F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={content.techStack.eyebrow}
          title={content.techStack.title}
          subtitle={content.techStack.subtitle}
          titleId="tech-stack-heading"
          theme="light"
        />

        {/* Engineering Specification Ledger */}
        <div className="divide-y divide-[#E4E4DE] border-y border-[#E4E4DE]">
          {content.techStack.domains.map((domain, index) => (
            <div
              key={domain.key}
              className="grid gap-6 py-8 lg:grid-cols-12 lg:items-start lg:gap-10"
            >
              <div className="lg:col-span-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#2563EB]">
                    0{index + 1}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#111215]">
                    {domain.title}
                  </h3>
                </div>
                <p className="mt-2 pl-7 text-sm leading-relaxed text-[#525866]">
                  {domain.subtitle}
                </p>
              </div>

              <div className="lg:col-span-7">
                <ul className="flex flex-wrap gap-2">
                  {domain.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[#E4E4DE] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs text-[#111215] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
