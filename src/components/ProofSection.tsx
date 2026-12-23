import { ArrowUpRight, Award, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function ProofSection() {
  const { content } = useLanguage();
  const certs = content.timeline.education.filter((item) => item.type === 'certification');
  const { testimonial } = content.proof;

  return (
    <section
      aria-labelledby="proof-heading"
      className="border-b border-[#E4E4DE] bg-[#FFFFFF] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Verified LinkedIn Recommendation */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-widest text-[#2563EB] uppercase">
              {content.proof.testimonialLabel}
            </p>
            <h2
              id="proof-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#111215] sm:text-3xl"
            >
              {content.proof.title}
            </h2>

            <figure className="mt-6 rounded-2xl border border-[#E4E4DE] bg-[#F7F7F5] p-6 sm:p-7">
              <Quote className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
              <blockquote className="mt-3 text-sm leading-relaxed text-[#111215] sm:text-[15px]">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4DE] pt-4">
                <div>
                  <p className="text-sm font-semibold text-[#111215]">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-[#525866]">{testimonial.context}</p>
                </div>
                <a
                  href={testimonial.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#2563EB] hover:underline"
                >
                  <span>{testimonial.sourceLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </figcaption>
            </figure>
          </div>

          {/* Public Certification Badges */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-widest text-[#787F8E] uppercase">
              {content.proof.certificationsLabel}
            </p>

            <div className="mt-5 space-y-3">
              {certs.map((cert) => (
                <a
                  key={cert.program}
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-[#111215] bg-[#111215] p-5 text-[#F7F7F5] transition-colors hover:border-[#2563EB]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#60A5FA]">
                      <Award className="h-4 w-4" />
                      <span>{cert.institution}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-colors group-hover:text-[#60A5FA]" />
                  </div>
                  <p className="mt-2.5 font-display text-base font-semibold">
                    {cert.program}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#9CA3AF]">
                    {cert.period && <span>{cert.period}</span>}
                    {cert.credentialId && <span>{cert.credentialId}</span>}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
