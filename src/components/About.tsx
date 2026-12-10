import { Bot, Briefcase, Building2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { PillarIconKey } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const PILLAR_ICONS: Record<PillarIconKey, typeof Building2> = {
  enterprise: Building2,
  ai: Bot,
  business: Briefcase,
};

export function About() {
  const { content } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#1E293B]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={content.about.sectionIndex}
          eyebrow={content.about.eyebrow}
          title={content.about.title}
          titleId="about-heading"
        />

        {/* Narrative paragraphs */}
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          {content.about.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base leading-relaxed text-[#94A3B8] sm:text-[17px]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* 3 Pillar cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {content.about.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <article
                key={pillar.title}
                className="group flex flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#0F1626] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/40 hover:bg-[#131C31]"
              >
                <div>
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8] transition-colors group-hover:border-[#38BDF8]/50">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-lg font-semibold text-[#F8FAFC]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#1E293B] pt-4">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#1E293B] bg-[#0B0F19] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
