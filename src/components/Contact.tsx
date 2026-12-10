import { useState } from 'react';
import { ArrowUpRight, Building2, Check, Copy, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Contact() {
  const { content } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: ignore if clipboard API is unavailable
    }
  };

  return (
    <footer id="contact" className="pt-20 pb-12 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#1E293B] bg-[#0F1626] p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#38BDF8]/10 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left CTA copy */}
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#38BDF8] uppercase">
                <span>{content.contact.sectionIndex}</span>
                <span className="text-[#334155]">//</span>
                <span>{content.contact.eyebrow}</span>
              </div>

              <h2 className="text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
                {content.contact.headline}
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#94A3B8]">
                {content.contact.subtext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${content.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:bg-[#7DD3FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{content.contact.primaryEmailCta}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#1E293B] bg-[#0B0F19] px-4 py-3 font-mono text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/40"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span className="text-[#38BDF8]">
                        {content.contact.copiedEmailLabel}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#94A3B8]" />
                      <span>{content.contact.copyEmailLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right channels & B2B info */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-[#1E293B] bg-[#0B0F19]/80 p-5">
                <p className="font-mono text-[11px] tracking-wider text-[#64748B] uppercase">
                  {content.contact.directChannelsTitle}
                </p>

                <div className="mt-3 space-y-2.5">
                  <a
                    href={`mailto:${content.contact.email}`}
                    className="flex items-center justify-between rounded-xl border border-[#1E293B] bg-[#0F1626] px-3.5 py-2.5 text-sm text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/40"
                  >
                    <span className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 text-[#38BDF8]" />
                      <span className="font-mono text-xs">{content.contact.email}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#64748B]" />
                  </a>

                  <a
                    href={content.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#1E293B] bg-[#0F1626] px-3.5 py-2.5 text-sm text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/40"
                  >
                    <span className="flex items-center gap-2.5">
                      <LinkedInIcon className="h-4 w-4 text-[#38BDF8]" />
                      <span className="font-mono text-xs">
                        {content.contact.linkedinDisplay}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#64748B]" />
                  </a>

                  <a
                    href={content.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#1E293B] bg-[#0F1626] px-3.5 py-2.5 text-sm text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/40"
                  >
                    <span className="flex items-center gap-2.5">
                      <GitHubIcon className="h-4 w-4 text-[#38BDF8]" />
                      <span className="font-mono text-xs">
                        {content.contact.githubDisplay}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#64748B]" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#1E293B] bg-[#0B0F19]/80 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#64748B] uppercase">
                  <Building2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>{content.contact.companyCardTitle}</span>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-[#F8FAFC]">
                  {content.contact.companyName}
                </p>
                <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                  {content.contact.companyIcoLabel}: {content.contact.companyIcoValue}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  {content.contact.companyLocation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#1E293B]/80 pt-8 text-xs text-[#64748B] sm:flex-row">
          <p>{content.contact.footerCopyright}</p>
          <p className="font-mono text-[11px]">{content.contact.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
