import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, UserCheck } from 'lucide-react';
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
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <footer id="contact" className="bg-[#F7F7F5] pt-20 pb-12 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left editorial CTA */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-widest text-[#2563EB] uppercase">
              {content.contact.eyebrow}
            </p>

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111215] sm:text-5xl sm:leading-[1.1]">
              {content.contact.headline}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525866] sm:text-lg">
              {content.contact.subtext}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${content.contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#111215] px-6 py-3.5 text-sm font-medium text-[#F7F7F5] transition-colors hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <Mail className="h-4 w-4" />
                <span>{content.contact.primaryEmailCta}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4D4CE] bg-[#FFFFFF] px-5 py-3.5 font-mono text-xs font-medium text-[#111215] transition-colors hover:border-[#111215]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span className="text-[#2563EB]">
                      {content.contact.copiedEmailLabel}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#787F8E]" />
                    <span>{content.contact.copyEmailLabel}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right direct channels & personal OSVČ billing details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-6">
              <p className="font-mono text-[11px] tracking-widest text-[#787F8E] uppercase">
                {content.contact.directChannelsTitle}
              </p>

              <div className="mt-4 divide-y divide-[#E4E4DE] border-y border-[#E4E4DE]">
                <a
                  href={`mailto:${content.contact.email}`}
                  className="flex items-center justify-between py-3 text-sm text-[#111215] transition-colors hover:text-[#2563EB]"
                >
                  <span className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#2563EB]" />
                    <span className="font-mono text-xs">{content.contact.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#787F8E]" />
                </a>

                <a
                  href={content.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3 text-sm text-[#111215] transition-colors hover:text-[#2563EB]"
                >
                  <span className="flex items-center gap-2.5">
                    <LinkedInIcon className="h-4 w-4 text-[#2563EB]" />
                    <span className="font-mono text-xs">
                      {content.contact.linkedinDisplay}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#787F8E]" />
                </a>

                <a
                  href={content.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3 text-sm text-[#111215] transition-colors hover:text-[#2563EB]"
                >
                  <span className="flex items-center gap-2.5">
                    <GitHubIcon className="h-4 w-4 text-[#2563EB]" />
                    <span className="font-mono text-xs">
                      {content.contact.githubDisplay}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#787F8E]" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#787F8E] uppercase">
                <UserCheck className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>{content.contact.billingCardTitle}</span>
              </div>

              <p className="mt-3 font-display text-lg font-semibold text-[#111215]">
                {content.contact.billingName}
              </p>
              <p className="mt-0.5 text-xs text-[#525866]">
                {content.contact.billingLegalForm}
              </p>

              <dl className="mt-4 divide-y divide-[#E4E4DE] border-t border-[#E4E4DE] text-xs">
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-[#787F8E]">{content.contact.billingIcoLabel}</dt>
                  <dd className="font-mono font-medium text-[#111215]">
                    {content.contact.billingIcoValue}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-[#787F8E]">{content.contact.billingAddressLabel}</dt>
                  <dd className="text-right font-mono text-[#111215]">
                    {content.contact.billingAddressValue}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-[#787F8E]">{content.contact.billingBaseLabel}</dt>
                  <dd className="text-right text-[#525866]">
                    {content.contact.billingBaseValue}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#E4E4DE] pt-8 text-xs text-[#787F8E] sm:flex-row">
          <p>{content.contact.footerCopyright}</p>
          <p className="font-mono text-[11px]">{content.contact.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
