import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { InteractiveFieldCanvas } from './InteractiveFieldCanvas';

function clampHintPosition(
  clientX: number,
  clientY: number,
  container: HTMLElement
): { x: number; y: number } {
  const rect = container.getBoundingClientRect();
  const rawX = clientX - rect.left + 16;
  const rawY = clientY - rect.top + 18;
  const maxX = Math.max(16, rect.width - 210);
  const maxY = Math.max(16, rect.height - 44);

  return {
    x: Math.min(Math.max(16, rawX), maxX),
    y: Math.min(Math.max(16, rawY), maxY),
  };
}

export function Hero() {
  const { content } = useLanguage();
  const { navigateToSection } = useRouter();
  const heroRef = useRef<HTMLElement | null>(null);
  const dwellTimerRef = useRef<number | null>(null);
  const hasClickedWaveRef = useRef(false);

  const [showClickHint, setShowClickHint] = useState(false);
  const [hintPos, setHintPos] = useState({ x: 0, y: 0 });

  const clearDwellTimer = () => {
    if (dwellTimerRef.current !== null) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearDwellTimer();
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;

    const target = event.target as HTMLElement | null;
    if (target && target.closest('a, button')) {
      clearDwellTimer();
      setShowClickHint(false);
      return;
    }

    const container = heroRef.current;
    if (!container) return;

    setHintPos(clampHintPosition(event.clientX, event.clientY, container));

    if (!hasClickedWaveRef.current && dwellTimerRef.current === null && !showClickHint) {
      dwellTimerRef.current = window.setTimeout(() => {
        dwellTimerRef.current = null;
        if (!hasClickedWaveRef.current) {
          setShowClickHint(true);
        }
      }, 1400);
    }
  };

  const handlePointerLeave = () => {
    clearDwellTimer();
    setShowClickHint(false);
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement | null;
    if (target && target.closest('a, button')) {
      return;
    }
    hasClickedWaveRef.current = true;
    clearDwellTimer();
    setShowClickHint(false);
  };

  return (
    <section
      ref={heroRef}
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className="relative flex min-h-[86vh] flex-col justify-between overflow-hidden border-b border-[#E4E4DE] bg-[#F7F7F5]"
    >
      {/* Interactive kinetic vector-flow canvas */}
      <InteractiveFieldCanvas containerRef={heroRef as RefObject<HTMLElement | null>} />

      {/* Subtle warm radial paper readability mask behind typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_46%,rgba(247,247,245,0.94)_0%,rgba(247,247,245,0.72)_45%,rgba(247,247,245,0.20)_82%)]"
      />

      {/* Discreet cursor-dwell hint for the kinetic ripple */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(${hintPos.x}px, ${hintPos.y}px, 0)` }}
        className={`pointer-events-none absolute left-0 top-0 z-20 hidden items-center gap-2 rounded-full border border-[#E4E4DE]/90 bg-[#FFFFFF]/85 px-3 py-1 font-mono text-[11px] text-[#525866] shadow-xs backdrop-blur-sm transition-opacity duration-500 sm:inline-flex ${
          showClickHint ? 'opacity-90' : 'opacity-0'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]/75" />
        <span>{content.hero.canvasHint}</span>
      </div>

      {/* Main editorial centerpiece */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-12 pb-10 sm:px-6 sm:pt-18 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DE] bg-[#FFFFFF]/90 px-3.5 py-1.5 font-mono text-xs font-medium text-[#111215] backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                <span>{content.hero.badge}</span>
              </span>
              <span className="font-mono text-xs text-[#525866]">
                {content.hero.eyebrow}
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-[#111215] sm:text-5xl lg:text-[3.55rem]">
              {content.hero.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#525866] sm:text-lg sm:leading-relaxed">
              {content.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#111215] px-6 py-3.5 text-sm font-medium text-[#F7F7F5] transition-colors hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5]"
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => navigateToSection('projects')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4D4CE] bg-[#FFFFFF]/85 px-6 py-3.5 text-sm font-medium text-[#111215] backdrop-blur-xs transition-colors hover:border-[#111215] hover:bg-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <span>{content.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4 text-[#2563EB]" />
              </button>
            </div>

            {/* Typographic Experience Trust Strip */}
            <div className="mt-9 border-t border-[#E4E4DE]/80 pt-5">
              <p className="font-mono text-[10px] tracking-widest text-[#787F8E] uppercase">
                {content.hero.trustLabel}
              </p>
              <ul className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                {content.hero.trustItems.map((item) => (
                  <li
                    key={item}
                    className="font-display text-sm font-semibold tracking-tight text-[#525866]/90 sm:text-[15px]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right studio portrait frame */}
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <figure className="relative overflow-hidden rounded-3xl border border-[#E4E4DE] bg-gradient-to-b from-[#FFFFFF]/95 via-[#F3F3EE]/95 to-[#E8E8E1]/95 pt-6 shadow-sm backdrop-blur-xs">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full border border-[#2563EB]/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-20 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full border border-[#2563EB]/10"
              />
              <img
                src="/images/tomas-hero.webp"
                alt={content.hero.portraitAlt}
                width={797}
                height={948}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="relative z-10 mx-auto block h-auto w-[88%] max-w-[390px] object-contain object-bottom drop-shadow-[0_14px_24px_rgba(17,18,21,0.12)]"
              />
              <figcaption className="relative z-10 flex items-center justify-between gap-2 border-t border-[#E4E4DE] bg-[#FFFFFF]/90 px-4 py-3 font-mono text-[11px] text-[#525866]">
                <span className="inline-flex items-center gap-2 font-medium text-[#111215]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                  <span>{content.nav.brand}</span>
                </span>
                <span>{content.hero.portraitCaption}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Bottom Swiss hairline bar */}
      <div className="relative z-10 border-t border-[#E4E4DE]/90 bg-[#F7F7F5]/75 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-5 px-4 py-4 sm:px-6 lg:px-8">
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
      </div>
    </section>
  );
}
