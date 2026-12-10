import { ArrowRight, ArrowUpRight, Mail, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Hero() {
  const { content } = useLanguage();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#1E293B]/80 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Subtle architectural backdrop */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[#38BDF8]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-[#38BDF8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              <span>{content.hero.badge}</span>
            </div>

            <h1 className="text-3xl leading-[1.15] font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.25rem]">
              {content.hero.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {content.hero.subheadline}
            </p>

            {/* Primary & secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#0B0F19] transition-all hover:bg-[#7DD3FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-[#1E293B] bg-[#0F1626] px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:bg-[#131C31] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <span>{content.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Quick social & dev links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#1E293B]/80 pt-6">
              <span className="mr-1 font-mono text-xs text-[#64748B] uppercase">
                {content.hero.quickLinksLabel}:
              </span>
              <a
                href={content.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#1E293B] bg-[#0F1626]/80 px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC]"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={content.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#1E293B] bg-[#0F1626]/80 px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC]"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={`mailto:${content.contact.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-[#1E293B] bg-[#0F1626]/80 px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC]"
              >
                <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>{content.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Right column: Executive architecture snapshot card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#1E293B] bg-[#0F1626]/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-[#1E293B] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Terminal className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      {content.hero.snapshotHeader}
                    </p>
                    <p className="font-mono text-[11px] text-[#64748B]">
                      {content.hero.snapshotSubtitle}
                    </p>
                  </div>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3">
                {content.hero.snapshotMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#1E293B] bg-[#0B0F19]/75 p-3.5"
                  >
                    <dt className="text-[11px] font-medium text-[#64748B]">
                      {metric.label}
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[#F8FAFC]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 rounded-xl border border-[#1E293B] bg-[#0B0F19]/60 p-4">
                <p className="font-mono text-[11px] tracking-wider text-[#38BDF8] uppercase">
                  {content.hero.snapshotFocusTitle}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {content.hero.snapshotFocusItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#94A3B8]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
