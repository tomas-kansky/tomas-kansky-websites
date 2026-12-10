import { useRef } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { InteractiveFieldCanvas } from './InteractiveFieldCanvas';

export function Hero() {
  const { content } = useLanguage();
  const heroRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden border-b border-[#E4E4DE] bg-[#F7F7F5]"
    >
      {/* Interactive kinetic vector-flow canvas */}
      <InteractiveFieldCanvas containerRef={heroRef} />

      {/* Subtle warm radial paper readability mask behind typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_46%,rgba(247,247,245,0.92)_0%,rgba(247,247,245,0.68)_42%,rgba(247,247,245,0.18)_78%)]"
      />

      {/* Main editorial centerpiece */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-16 pb-10 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28">
        <div className="max-w-4xl">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DE] bg-[#FFFFFF]/90 px-3.5 py-1.5 font-mono text-xs font-medium text-[#111215] backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              <span>{content.hero.badge}</span>
            </span>
            <span className="font-mono text-xs text-[#525866]">
              {content.hero.eyebrow}
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-[#111215] sm:text-6xl lg:text-[4.25rem]">
            {content.hero.headline}
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#525866] sm:text-xl sm:leading-relaxed">
            {content.hero.subheadline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#111215] px-6 py-3.5 text-sm font-medium text-[#F7F7F5] transition-colors hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5]"
            >
              <span>{content.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4CE] bg-[#FFFFFF]/85 px-6 py-3.5 text-sm font-medium text-[#111215] backdrop-blur-xs transition-colors hover:border-[#111215] hover:bg-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <span>{content.hero.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4 text-[#2563EB]" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Swiss hairline bar */}
      <div className="relative z-10 border-t border-[#E4E4DE]/90 bg-[#F7F7F5]/75 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-5">
            <span className="font-mono text-[11px] tracking-wider text-[#787F8E] uppercase">
              {content.hero.quickLinksLabel}
            </span>
            <a
              href={content.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111215] transition-colors hover:text-[#2563EB]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 text-[#787F8E]" />
            </a>

            <a
              href={content.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111215] transition-colors hover:text-[#2563EB]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 text-[#787F8E]" />
            </a>

            <a
              href={`mailto:${content.contact.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111215] transition-colors hover:text-[#2563EB]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{content.contact.email}</span>
            </a>
          </div>

          <p className="hidden font-mono text-[11px] text-[#787F8E] sm:block">
            {content.hero.canvasHint}
          </p>
        </div>
      </div>
    </section>
  );
}
