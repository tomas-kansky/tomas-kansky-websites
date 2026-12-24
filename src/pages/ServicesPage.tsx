import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getHomePath, useRouter } from '../context/RouterContext';

export function ServicesPage() {
  const { language, content } = useLanguage();
  const { navigate } = useRouter();
  const s = content.services;

  return (
    <div className="border-b border-[#E4E4DE] bg-[#F7F7F5] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <a
          href={getHomePath(language)}
          onClick={(e) => {
            e.preventDefault();
            navigate(getHomePath(language));
          }}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#525866] transition-colors hover:text-[#111215]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{s.backHome}</span>
        </a>

        <header className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-widest text-[#2563EB] uppercase">
              {s.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111215] sm:text-5xl sm:leading-[1.08]">
              {s.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525866] sm:text-lg">
              {s.subtitle}
            </p>
          </div>

          <div className="mx-auto w-full max-w-[260px] lg:col-span-4 lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-[#E4E4DE] bg-gradient-to-b from-[#FFFFFF] to-[#ECECE6] pt-5">
              <img
                src="/images/tomas-macbook.webp"
                alt={s.photoAlt}
                width={626}
                height={1108}
                loading="eager"
                decoding="async"
                className="mx-auto block h-64 w-auto object-contain object-bottom sm:h-72"
              />
            </div>
          </div>
        </header>

        {/* Service Packages */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {s.packages.map((pkg) => (
            <article
              key={pkg.number}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-6 sm:p-7"
            >
              <div>
                <span className="font-mono text-xs font-medium text-[#2563EB]">
                  {pkg.number}
                </span>
                <h2 className="mt-3 font-display text-xl font-semibold text-[#111215]">
                  {pkg.title}
                </h2>
                <p className="mt-1.5 font-mono text-[11px] text-[#787F8E]">
                  {pkg.idealFor}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#525866]">
                  {pkg.description}
                </p>

                <div className="mt-6 border-t border-[#E4E4DE] pt-4">
                  <p className="font-mono text-[10px] tracking-widest text-[#787F8E] uppercase">
                    {s.deliverablesLabel}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#111215]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#E4E4DE] bg-[#F7F7F5] px-3.5 py-2.5">
                <p className="font-mono text-[10px] tracking-widest text-[#787F8E] uppercase">
                  {s.scopeLabel}
                </p>
                <p className="mt-1 text-xs font-medium text-[#111215]">
                  {pkg.typicalScope}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Collaboration Process */}
        <section className="mt-16 rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-6 sm:p-10">
          <h2 className="font-display text-2xl font-semibold text-[#111215]">
            {s.processTitle}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {s.processSteps.map((step) => (
              <div key={step.number}>
                <span className="font-mono text-xs text-[#2563EB]">
                  {step.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#111215]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#111215] p-8 text-[#F7F7F5] sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">{s.ctaHeading}</h2>
            <p className="mt-2 text-sm text-[#9CA3AF]">{s.ctaText}</p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F7F7F5] px-6 py-3 text-sm font-semibold text-[#111215] transition-colors hover:bg-[#60A5FA]"
          >
            <span>{s.ctaButton}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
