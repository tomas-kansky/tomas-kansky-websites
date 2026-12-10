import { Award, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './SectionHeader';

export function Timeline() {
  const { content } = useLanguage();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#1E293B]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={content.timeline.sectionIndex}
          eyebrow={content.timeline.eyebrow}
          title={content.timeline.title}
          subtitle={content.timeline.subtitle}
          titleId="experience-heading"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Career Timeline */}
          <div className="lg:col-span-7">
            <h3 className="mb-6 font-mono text-xs font-medium tracking-wider text-[#64748B] uppercase">
              {content.timeline.experienceHeading}
            </h3>

            <ol className="relative space-y-8 border-l border-[#1E293B] pl-6 sm:pl-8">
              {content.timeline.experiences.map((exp) => (
                <li key={`${exp.period}-${exp.role}`} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[39px] ${
                      exp.isCurrent
                        ? 'border-[#38BDF8] bg-[#38BDF8]/25 shadow-[0_0_12px_rgba(56,189,248,0.6)]'
                        : 'border-[#334155] bg-[#0F1626]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        exp.isCurrent ? 'bg-[#38BDF8]' : 'bg-[#64748B]'
                      }`}
                    />
                  </span>

                  <div className="rounded-2xl border border-[#1E293B] bg-[#0F1626] p-5 transition-colors hover:border-[#38BDF8]/35 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[#38BDF8]">
                        {exp.period}
                      </span>
                      {exp.isCurrent && (
                        <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#38BDF8] uppercase">
                          {content.timeline.currentBadge}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2 text-lg font-semibold text-[#F8FAFC]">
                      {exp.role}
                    </h4>
                    <p className="text-sm font-medium text-[#94A3B8]">
                      {exp.organization}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      {exp.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#1E293B] pt-3.5">
                      {exp.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#94A3B8]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#38BDF8]"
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

          {/* Education & Certifications */}
          <div className="lg:col-span-5">
            <h3 className="mb-6 font-mono text-xs font-medium tracking-wider text-[#64748B] uppercase">
              {content.timeline.educationHeading}
            </h3>

            <div className="space-y-4">
              {content.timeline.education.map((item) => {
                const isCert = item.type === 'certification';
                return (
                  <div
                    key={item.program}
                    className={`rounded-2xl border p-5 transition-colors ${
                      isCert
                        ? 'border-[#38BDF8]/35 bg-[#0F1626]'
                        : 'border-[#1E293B] bg-[#0F1626] hover:border-[#38BDF8]/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]">
                        {isCert ? (
                          <Award className="h-5 w-5" />
                        ) : (
                          <GraduationCap className="h-5 w-5" />
                        )}
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase ${
                          isCert
                            ? 'border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]'
                            : 'border border-[#1E293B] bg-[#0B0F19] text-[#94A3B8]'
                        }`}
                      >
                        {isCert
                          ? content.timeline.certificationBadge
                          : content.timeline.degreeBadge}
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-xs text-[#64748B]">
                      {item.institution}
                    </p>
                    <h4 className="mt-1 text-base font-semibold text-[#F8FAFC]">
                      {item.program}
                    </h4>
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
