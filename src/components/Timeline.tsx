import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './SectionHeader';

export function Timeline() {
  const { content } = useLanguage();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#E4E4DE] bg-[#F7F7F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={content.timeline.eyebrow}
          title={content.timeline.title}
          subtitle={content.timeline.subtitle}
          titleId="experience-heading"
          theme="light"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Career Timeline */}
          <div className="lg:col-span-7">
            <h3 className="mb-6 font-mono text-xs font-medium tracking-widest text-[#787F8E] uppercase">
              {content.timeline.experienceHeading}
            </h3>

            <ol className="relative space-y-6 border-l border-[#D4D4CE] pl-6 sm:pl-8">
              {content.timeline.experiences.map((exp) => (
                <li key={`${exp.period}-${exp.role}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[30px] top-6 flex h-3 w-3 items-center justify-center rounded-full border sm:-left-[38px] ${
                      exp.isCurrent
                        ? 'border-[#2563EB] bg-[#2563EB]'
                        : 'border-[#A1A1AA] bg-[#F7F7F5]'
                    }`}
                  />

                  <div className="rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-6 transition-colors hover:border-[#111215]/30">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="font-medium text-[#2563EB]">{exp.period}</span>
                        {exp.location && (
                          <span className="text-[#787F8E]">· {exp.location}</span>
                        )}
                      </div>
                      {exp.isCurrent && (
                        <span className="rounded-full border border-[#2563EB]/25 bg-[#2563EB]/8 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#2563EB] uppercase">
                          {content.timeline.currentBadge}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2 font-display text-lg font-semibold text-[#111215]">
                      {exp.role}
                    </h4>
                    <p className="text-sm font-medium text-[#525866]">
                      {exp.organization}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                      {exp.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#E4E4DE] pt-3.5">
                      {exp.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#525866]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#2563EB]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Certifications & Education */}
          <div className="lg:col-span-5">
            <h3 className="mb-6 font-mono text-xs font-medium tracking-widest text-[#787F8E] uppercase">
              {content.timeline.educationHeading}
            </h3>

            <div className="space-y-4">
              {content.timeline.education.map((item) => {
                const isCert = item.type === 'certification';
                return (
                  <div
                    key={item.program}
                    className={`rounded-2xl border p-6 transition-colors ${
                      isCert
                        ? 'border-[#111215] bg-[#111215] text-[#F7F7F5]'
                        : 'border-[#E4E4DE] bg-[#FFFFFF] text-[#111215] hover:border-[#111215]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-xs ${
                          isCert ? 'text-[#60A5FA]' : 'text-[#787F8E]'
                        }`}
                      >
                        {isCert ? (
                          <Award className="h-3.5 w-3.5" />
                        ) : (
                          <GraduationCap className="h-3.5 w-3.5" />
                        )}
                        <span>{item.institution}</span>
                      </span>

                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase ${
                          isCert
                            ? 'border border-white/20 bg-white/10 text-[#F7F7F5]'
                            : 'border border-[#E4E4DE] bg-[#F7F7F5] text-[#525866]'
                        }`}
                      >
                        {isCert
                          ? content.timeline.certificationBadge
                          : content.timeline.degreeBadge}
                      </span>
                    </div>

                    <h4 className="mt-3 font-display text-base font-semibold">
                      {item.program}
                    </h4>

                    {(item.period || item.credentialId) && (
                      <div
                        className={`mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] ${
                          isCert ? 'text-[#9CA3AF]' : 'text-[#787F8E]'
                        }`}
                      >
                        {item.period && <span>{item.period}</span>}
                        {item.credentialId && <span>{item.credentialId}</span>}
                      </div>
                    )}

                    {item.note && (
                      <p
                        className={`mt-2.5 text-xs leading-relaxed ${
                          isCert ? 'text-[#CBD5E1]' : 'text-[#525866]'
                        }`}
                      >
                        {item.note}
                      </p>
                    )}

                    {item.credentialUrl && item.verifyLabel && (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3.5 inline-flex items-center gap-1 font-mono text-xs font-medium text-[#60A5FA] hover:underline"
                      >
                        <span>{item.verifyLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
