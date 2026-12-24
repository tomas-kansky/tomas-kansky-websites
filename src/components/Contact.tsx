import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, UserCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Contact() {
  const { content } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const selectedTopic = content.contact.formTopics[selectedTopicIdx] ?? content.contact.formTopics[0];
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const buildBriefText = () => {
    const lines = [
      `${content.contact.formTopicLabel}: ${selectedTopic}`,
      `${content.contact.formNameLabel}: ${name.trim() || '-'}`,
      `${content.contact.formEmailLabel}: ${senderEmail.trim() || '-'}`,
      '',
      message.trim() || '-',
    ];
    return lines.join('\n');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `[tomas-kansky.cz] ${selectedTopic}${name.trim() ? ` — ${name.trim()}` : ''}`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${content.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <footer id="contact" className="bg-[#F7F7F5] pt-20 pb-12 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: Headline + Quick Inquiry Form */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-widest text-[#2563EB] uppercase">
              {content.contact.eyebrow}
            </p>

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111215] sm:text-4xl sm:leading-[1.12]">
              {content.contact.headline}
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#525866]">
              {content.contact.subtext}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${content.contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#111215] px-5 py-2.5 text-sm font-medium text-[#F7F7F5] transition-colors hover:bg-[#2563EB]"
              >
                <Mail className="h-4 w-4" />
                <span>{content.contact.primaryEmailCta}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4D4CE] bg-[#FFFFFF] px-4 py-2.5 font-mono text-xs font-medium text-[#111215] transition-colors hover:border-[#111215]"
              >
                {copiedEmail ? (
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

            {/* Structured Inquiry Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-6 sm:p-7"
            >
              <h3 className="font-display text-lg font-semibold text-[#111215]">
                {content.contact.formTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#787F8E]">
                {content.contact.formSubtitle}
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block font-mono text-[11px] font-medium text-[#525866]"
                  >
                    {content.contact.formNameLabel}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={content.contact.formNamePlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-[#E4E4DE] bg-[#F7F7F5] px-3 py-2 text-sm text-[#111215] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block font-mono text-[11px] font-medium text-[#525866]"
                  >
                    {content.contact.formEmailLabel}
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={content.contact.formEmailPlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-[#E4E4DE] bg-[#F7F7F5] px-3 py-2 text-sm text-[#111215] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <span className="block font-mono text-[11px] font-medium text-[#525866]">
                  {content.contact.formTopicLabel}
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {content.contact.formTopics.map((topic, idx) => {
                    const isSelected = selectedTopicIdx === idx;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopicIdx(idx)}
                        className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                          isSelected
                            ? 'border-[#111215] bg-[#111215] text-[#F7F7F5]'
                            : 'border-[#E4E4DE] bg-[#F7F7F5] text-[#525866] hover:border-[#111215]/40'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="inquiry-message"
                  className="block font-mono text-[11px] font-medium text-[#525866]"
                >
                  {content.contact.formMessageLabel}
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={content.contact.formMessagePlaceholder}
                  className="mt-1.5 w-full resize-y rounded-lg border border-[#E4E4DE] bg-[#F7F7F5] px-3 py-2 text-sm text-[#111215] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1D4ED8]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{content.contact.formSubmitLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4DE] bg-[#F7F7F5] px-4 py-2.5 font-mono text-[11px] text-[#525866] transition-colors hover:border-[#111215] hover:text-[#111215]"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span className="text-[#2563EB]">
                        {content.contact.formCopiedBriefLabel}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{content.contact.formCopyBriefLabel}</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-3 text-[11px] text-[#787F8E]">
                {content.contact.formNote}
              </p>
            </form>
          </div>

          {/* Right column: Personal presence card, engagement facts, direct channels, billing info */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-4 overflow-hidden rounded-2xl border border-[#E4E4DE] bg-gradient-to-r from-[#FFFFFF] to-[#ECECE6] pr-5">
              <div className="h-28 w-24 shrink-0 overflow-hidden bg-[#ECECE6] pt-2">
                <img
                  src="/images/tomas-macbook.webp"
                  alt={content.contact.photoAlt}
                  width={626}
                  height={1108}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="py-3">
                <p className="font-display text-base font-semibold text-[#111215]">
                  {content.contact.billingName}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#525866]">
                  {content.contact.directContactNote}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#111215] bg-[#111215] p-6 text-[#F7F7F5]">
              <p className="font-mono text-[11px] tracking-widest text-[#60A5FA] uppercase">
                {content.contact.engagementTitle}
              </p>
              <dl className="mt-4 divide-y divide-white/10 border-t border-white/10 text-xs">
                {content.contact.engagementFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 py-2.5"
                  >
                    <dt className="text-[#9CA3AF]">{fact.label}</dt>
                    <dd className="text-right font-mono font-medium text-[#F5F5F3]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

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
