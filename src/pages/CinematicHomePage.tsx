import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Send,
  X,
} from 'lucide-react';
import { ParticleMorphCanvas } from '../components/ParticleMorphCanvas';
import { useLanguage } from '../context/LanguageContext';
import {
  getBlogPath,
  getHomePath,
  getProfilePath,
  getProjectPath,
  getServicesPath,
  useRouter,
} from '../context/RouterContext';
import {
  CINEMATIC_CONTENT,
  type CinematicProjectItem,
  type RichSegment,
} from '../data/cinematicContent';
import type { Language } from '../types/portfolio';

function RichText({ segments }: { segments: RichSegment[] }) {
  return (
    <>
      {segments.map((seg, i) =>
        seg.bold ? (
          <strong key={i} className="font-semibold text-[#F8FAFC]">
            {seg.text}
          </strong>
        ) : (
          <span key={i}>{seg.text}</span>
        )
      )}
    </>
  );
}

const STAGE_IDS = ['home', 'manifesto', 'about', 'solutions', 'expertise', 'projects', 'contact'] as const;

export function CinematicHomePage() {
  const { language, setLanguage } = useLanguage();
  const { navigate } = useRouter();
  const c = CINEMATIC_CONTENT[language];

  const [stageProgress, setStageProgress] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<CinematicProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [billingOpen, setBillingOpen] = useState(false);

  const [name, setName] = useState('');
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [message, setMessage] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);

  const stageRefs = useRef<(HTMLElement | null)[]>([]);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  // Scroll -> continuous 3D particle stage (0..6) + TK 0..100% progress HUD
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      setScrollPercent(Math.round(Math.max(0, Math.min(1, scrollY / maxScroll)) * 100));

      const anchorY = scrollY + vh * 0.48;
      const centers: number[] = [];
      for (let i = 0; i < STAGE_IDS.length; i++) {
        const el = stageRefs.current[i];
        if (!el) {
          centers.push(i * vh);
          continue;
        }
        const rect = el.getBoundingClientRect();
        centers.push(rect.top + scrollY + rect.height * 0.45);
      }

      if (anchorY <= centers[0]) {
        setStageProgress(0);
        return;
      }
      const lastIdx = centers.length - 1;
      if (anchorY >= centers[lastIdx]) {
        setStageProgress(lastIdx);
        return;
      }

      for (let i = 0; i < lastIdx; i++) {
        const a = centers[i];
        const b = centers[i + 1];
        if (anchorY >= a && anchorY <= b) {
          const span = Math.max(1, b - a);
          setStageProgress(i + (anchorY - a) / span);
          return;
        }
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  // Desktop subtle custom magnetic cursor dot
  useEffect(() => {
    const dot = cursorRef.current;
    if (!dot || window.matchMedia('(pointer: coarse)').matches) return;

    let rafId = 0;
    let tx = -100;
    let ty = -100;
    let x = -100;
    let y = -100;
    let expanded = false;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = e.target as HTMLElement | null;
      expanded = Boolean(target?.closest('[data-cursor-expand]'));
    };

    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      const size = expanded ? 38 : 12;
      dot.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  // Keyboard Escape closes modal / menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getSubpageHref = (kind: 'profile' | 'services' | 'blog') => {
    if (kind === 'profile') return getProfilePath(language);
    if (kind === 'services') return getServicesPath(language);
    return getBlogPath(language);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(c.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const selectedTopic = c.contact.formTopics[selectedTopicIdx] ?? c.contact.formTopics[0];
  const buildBriefText = () =>
    [
      `${c.contact.formTopicLabel}: ${selectedTopic}`,
      `${c.contact.formNameLabel}: ${name.trim() || '-'}`,
      '',
      message.trim() || '-',
    ].join('\n');

  const handleBriefSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[tomas-kansky.cz] ${selectedTopic}${name.trim() ? ` — ${name.trim()}` : ''}`
    );
    window.location.href = `mailto:${c.contact.email}?subject=${subject}&body=${encodeURIComponent(buildBriefText())}`;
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

  const openInquiryWithTopic = (topicIndex: number) => {
    setSelectedTopicIdx(topicIndex);
    setBriefOpen(true);
    setActiveProject(null);
    window.requestAnimationFrame(() => scrollToSection('contact'));
  };

  const nextLang: Language = language === 'cs' ? 'en' : 'cs';

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05060A] text-[#F8FAFC]">
      {/* Scroll-morphing 3D particle background */}
      <ParticleMorphCanvas stageProgress={stageProgress} />

      {/* Subtle vignette for guaranteed text legibility over bright stars */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(5,6,10,0.58)_100%)]"
      />

      {/* Custom desktop cursor dot */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden h-3 w-3 rounded-full bg-white mix-blend-difference transition-[width,height] duration-200 lg:block"
      />

      {/* Fixed Minimalist Header (usta.agency layout) */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#05060A]/45 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          <a
            href={getHomePath(language)}
            data-cursor-expand
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-condensed text-xl font-semibold tracking-[0.22em] text-[#F8FAFC] transition-opacity hover:opacity-80 sm:text-2xl"
          >
            {c.header.brand}
          </a>

          <div className="flex items-center gap-5 sm:gap-7">
            <button
              type="button"
              data-cursor-expand
              onClick={() => scrollToSection('contact')}
              className="hidden cursor-pointer text-sm font-light text-[#E2E8F0] transition-colors hover:text-[#60A5FA] sm:inline-block"
            >
              {c.header.talkCta}
            </button>

            <button
              type="button"
              data-cursor-expand
              onClick={() => setLanguage(nextLang)}
              className="cursor-pointer font-mono text-xs font-medium tracking-widest text-[#94A3B8] uppercase transition-colors hover:text-[#F8FAFC]"
              aria-label={language === 'cs' ? 'Switch to English' : 'Přepnout do češtiny'}
            >
              {nextLang.toUpperCase()}
            </button>

            <button
              type="button"
              data-cursor-expand
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? c.header.closeMenuLabel : c.header.openMenuLabel}
              className="group flex h-9 w-9 cursor-pointer flex-col items-end justify-center gap-1.5"
            >
              <span
                className={`block h-[1.5px] bg-[#F8FAFC] transition-all duration-200 ${
                  menuOpen ? 'w-6 translate-y-[4px] rotate-45' : 'w-6 group-hover:w-5'
                }`}
              />
              <span
                className={`block h-[1.5px] bg-[#F8FAFC] transition-all duration-200 ${
                  menuOpen ? 'w-6 -translate-y-[3.5px] -rotate-45' : 'w-4 group-hover:w-6'
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Sleek Dark Glass Drawer */}
        {menuOpen && (
          <div className="border-t border-white/10 bg-[#05060A]/95 backdrop-blur-xl">
            <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-10 sm:px-8 md:grid-cols-2 lg:px-12">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#60A5FA] uppercase">
                  {c.header.sectionsHeading}
                </p>
                <ul className="mt-5 space-y-2">
                  {c.header.sectionLinks.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        data-cursor-expand
                        onClick={() => scrollToSection(item.id)}
                        className="cursor-pointer font-condensed text-3xl font-medium tracking-wide text-[#F8FAFC] uppercase transition-all hover:pl-3 hover:text-[#60A5FA] sm:text-4xl"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between border-t border-white/10 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#F59E0B] uppercase">
                    {c.header.subpagesHeading}
                  </p>
                  <ul className="mt-5 space-y-4">
                    {c.header.subpageLinks.map((link) => {
                      const href = getSubpageHref(link.kind);
                      return (
                        <li key={link.kind}>
                          <a
                            href={href}
                            data-cursor-expand
                            onClick={(e) => {
                              e.preventDefault();
                              setMenuOpen(false);
                              navigate(href);
                            }}
                            className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors hover:border-[#60A5FA]/60 hover:bg-white/[0.06]"
                          >
                            <div>
                              <p className="font-condensed text-2xl font-medium tracking-wide text-[#F8FAFC] uppercase group-hover:text-[#60A5FA]">
                                {link.label}
                              </p>
                              <p className="mt-1 text-xs font-light text-[#94A3B8]">
                                {link.hint}
                              </p>
                            </div>
                            <ArrowUpRight className="h-5 w-5 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60A5FA]" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <p className="mt-8 font-mono text-[11px] text-[#64748B]">
                  {c.contact.availability}
                </p>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="relative z-10">
        {/* STAGE 0: HERO (Rocket right, bold condensed title left) */}
        <section
          id="home"
          ref={(el) => {
            stageRefs.current[0] = el;
          }}
          className="flex min-h-screen flex-col justify-end pt-28 pb-16 sm:pb-24 lg:mb-[24vh] lg:justify-center lg:pb-20"
        >
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#60A5FA] uppercase sm:text-xs">
                {c.hero.eyebrow}
              </p>

              <h1 className="mt-5 font-condensed text-[clamp(3.6rem,11vw,8.6rem)] leading-[0.88] font-bold tracking-tight uppercase">
                {c.hero.lines.map((line) => (
                  <span
                    key={line.text}
                    className={`block ${line.outline ? 'text-outline' : 'text-[#F8FAFC]'}`}
                  >
                    {line.text}
                  </span>
                ))}
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed font-extralight text-[#CBD5E1] sm:text-xl sm:leading-[1.45]">
                <RichText segments={c.hero.subtitle} />
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  data-cursor-expand
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F8FAFC] px-6 py-3 text-sm font-semibold text-[#05060A] transition-colors hover:bg-[#60A5FA]"
                >
                  <span>{c.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  data-cursor-expand
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#05060A]/40 px-6 py-3 text-sm font-medium text-[#F8FAFC] backdrop-blur-sm transition-colors hover:border-[#F8FAFC]"
                >
                  <span>{c.hero.secondaryCta}</span>
                </button>

                <a
                  href={getProfilePath(language)}
                  data-cursor-expand
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(getProfilePath(language));
                  }}
                  className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs text-[#94A3B8] underline-offset-4 transition-colors hover:text-[#F59E0B] hover:underline"
                >
                  <span>{c.hero.profileLinkLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Trust strip */}
              <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 font-mono text-[11px] tracking-wider text-[#94A3B8] uppercase">
                {c.hero.trustItems.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-4">
                    <span>{item}</span>
                    {idx < c.hero.trustItems.length - 1 && (
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#F59E0B]/70" />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STAGE 1: MANIFESTO (Full-width starburst dust) */}
        <section
          id="manifesto"
          ref={(el) => {
            stageRefs.current[1] = el;
          }}
          className="flex min-h-[90vh] items-center py-28 lg:mb-[24vh]"
        >
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <p className="font-condensed text-[clamp(1.85rem,4.6vw,3.6rem)] leading-[1.15] font-medium tracking-wide text-[#F8FAFC] uppercase">
              {c.manifesto}
            </p>
          </div>
        </section>

        {/* STAGE 2: ABOUT (Satellite left, text right) */}
        <section
          id="about"
          ref={(el) => {
            stageRefs.current[2] = el;
          }}
          className="flex min-h-screen items-center py-24 lg:mb-[24vh]"
        >
          <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="rounded-2xl bg-[#05060A]/45 p-1 backdrop-blur-[2px] lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
                <h2 className="font-condensed text-[clamp(3.2rem,8vw,6.2rem)] leading-[0.9] font-bold tracking-tight text-[#F8FAFC] uppercase">
                  {c.about.title}
                </h2>
                <div className="mt-7 space-y-5 text-base leading-relaxed font-extralight text-[#CBD5E1] sm:text-xl sm:leading-[1.5]">
                  {c.about.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>
                      <RichText segments={paragraph} />
                    </p>
                  ))}
                </div>
                <a
                  href={getProfilePath(language)}
                  data-cursor-expand
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(getProfilePath(language));
                  }}
                  className="group mt-9 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                >
                  <span>{c.about.profileCta}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* STAGE 3: SOLUTIONS (Text left, bifurcating nebula right) */}
        <section
          id="solutions"
          ref={(el) => {
            stageRefs.current[3] = el;
          }}
          className="flex min-h-screen items-center py-24 lg:mb-[24vh]"
        >
          <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-6">
              <h2 className="font-condensed text-[clamp(3.2rem,8vw,6.2rem)] leading-[0.9] font-bold tracking-tight text-[#F8FAFC] uppercase">
                {c.solutions.title}
              </h2>
              <p className="mt-7 max-w-xl text-base leading-relaxed font-extralight text-[#CBD5E1] sm:text-xl sm:leading-[1.5]">
                <RichText segments={c.solutions.subtitle} />
              </p>

              {/* 3 Clickable B2B Solution Rows */}
              <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
                {c.solutions.items.map((item) => (
                  <button
                    key={item.number}
                    type="button"
                    data-cursor-expand
                    onClick={() => openInquiryWithTopic(item.topicIndex)}
                    className="usta-invert-row group flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-5 text-left transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-1 font-mono text-xs text-[#60A5FA]">
                        {item.number}
                      </span>
                      <div>
                        <p className="font-condensed text-xl font-medium tracking-wide text-[#F8FAFC] uppercase sm:text-2xl">
                          {item.title}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-[#94A3B8]">
                          {item.tag}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#F8FAFC]" />
                  </button>
                ))}
              </div>

              <a
                href={getServicesPath(language)}
                data-cursor-expand
                onClick={(e) => {
                  e.preventDefault();
                  navigate(getServicesPath(language));
                }}
                className="group mt-7 inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#F59E0B]"
              >
                <span>{c.solutions.servicesCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </section>

        {/* STAGE 4: EXPERTISE (Marquee header + 4 columns + rotating globe right) */}
        <section
          id="expertise"
          ref={(el) => {
            stageRefs.current[4] = el;
          }}
          className="flex min-h-screen flex-col justify-center py-24 lg:mb-[24vh]"
        >
          {/* Infinite Marquee Heading */}
          <div className="marquee-track overflow-hidden py-4">
            <div
              className="marquee-left flex w-max items-center whitespace-nowrap"
              style={{ ['--marquee-duration' as string]: '28s' }}
            >
              {Array.from({ length: 6 }).map((_, idx) => (
                <span
                  key={idx}
                  aria-hidden={idx > 0}
                  className="mr-10 font-condensed text-[clamp(3.2rem,9vw,8.2rem)] leading-none font-semibold tracking-tight text-[#F8FAFC] uppercase sm:mr-16"
                >
                  {c.expertise.marqueePrefix}{' '}
                  <span className="text-outline">{c.expertise.marqueeOutline}</span>
                </span>
              ))}
            </div>
          </div>

          {/* 4 Capability Columns */}
          <div className="mx-auto mt-12 w-full max-w-[1440px] px-5 sm:px-8 lg:mt-20 lg:px-12">
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
              {c.expertise.columns.map((col) => (
                <div key={col.title}>
                  <h3 className="border-b border-white/20 pb-4 font-condensed text-2xl font-semibold tracking-wide text-[#F8FAFC] uppercase sm:text-3xl">
                    {col.title}
                  </h3>
                  <ul className="mt-4 divide-y divide-white/[0.06]">
                    {col.items.map((item) => (
                      <li
                        key={item}
                        className="usta-invert-row px-2 py-2.5 text-base font-light text-[#E2E8F0] sm:text-lg"
                      >
                        <div>{item}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STAGE 5: PROJECTS / SOLO CREW (Astronaut left, text right + 3 clickable marquee strips) */}
        <section
          id="projects"
          ref={(el) => {
            stageRefs.current[5] = el;
          }}
          className="flex min-h-screen flex-col justify-center py-24 lg:mb-[22vh]"
        >
          <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 className="font-condensed text-[clamp(3rem,7.4vw,6rem)] leading-[0.9] font-bold tracking-tight uppercase">
                {c.projects.lines.map((line) => (
                  <span
                    key={line.text}
                    className={`block ${line.outline ? 'text-outline' : 'text-[#F8FAFC]'}`}
                  >
                    {line.text}
                  </span>
                ))}
              </h2>
              <p className="mt-7 max-w-xl text-base leading-relaxed font-extralight text-[#CBD5E1] sm:text-xl sm:leading-[1.5]">
                <RichText segments={c.projects.subtitle} />
              </p>
              <p className="mt-5 font-mono text-[11px] tracking-wider text-[#60A5FA] uppercase">
                {c.projects.clickHint}
              </p>
            </div>
          </div>

          {/* 3 Clickable Kinetic Project Marquee Rows */}
          <div className="mt-16 space-y-8 sm:mt-24 sm:space-y-12">
            {c.projects.rows.map((row, rowIdx) => {
              const isReverse = rowIdx === 1;
              const duration = rowIdx === 0 ? '38s' : rowIdx === 1 ? '42s' : '36s';
              return (
                <div key={rowIdx} className="marquee-track overflow-hidden py-1">
                  <div
                    className={`flex w-max items-center whitespace-nowrap ${
                      isReverse ? 'marquee-right' : 'marquee-left'
                    } ${activeProject ? 'marquee-paused' : ''}`}
                    style={{ ['--marquee-duration' as string]: duration }}
                  >
                    {[...row, ...row].map((project, itemIdx) => (
                      <button
                        key={`${project.id}-${itemIdx}`}
                        type="button"
                        data-cursor-expand
                        aria-hidden={itemIdx >= row.length}
                        tabIndex={itemIdx >= row.length ? -1 : 0}
                        onClick={() => setActiveProject(project)}
                        className="group mr-12 inline-flex cursor-pointer flex-col items-start text-left focus:outline-none sm:mr-20"
                      >
                        <span
                          className={`font-condensed text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.95] font-semibold tracking-tight uppercase transition-colors ${
                            project.outline
                              ? 'text-outline text-outline-interactive'
                              : 'text-[#F8FAFC] group-hover:text-[#60A5FA]'
                          }`}
                        >
                          {project.name}
                        </span>
                        <span className="mt-2 inline-flex items-center gap-2 font-mono text-xs font-light text-[#94A3B8] transition-colors group-hover:text-[#F8FAFC] sm:text-sm">
                          <span>{project.badge}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#60A5FA]" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* STAGE 6: GIANT EMAIL CONTACT (Centered Astronaut behind email) */}
        <section
          id="contact"
          ref={(el) => {
            stageRefs.current[6] = el;
          }}
          className="relative flex min-h-screen flex-col justify-center py-28 pb-36"
        >
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col items-center text-center">
              <p className="mb-3 self-center font-mono text-xs tracking-[0.18em] text-[#94A3B8] lowercase sm:text-sm">
                {c.contact.prompt}
              </p>

              <a
                href={`mailto:${c.contact.email}`}
                data-cursor-expand
                className="font-sans text-[clamp(2.05rem,7.2vw,7.4rem)] leading-[1.08] font-extralight tracking-tight text-[#E2E8F0] transition-colors hover:text-[#60A5FA]"
              >
                {c.contact.email}
              </a>

              {/* Action controls right under giant email */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  data-cursor-expand
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#05060A]/65 px-5 py-2.5 font-mono text-xs text-[#F8FAFC] backdrop-blur-sm transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#60A5FA]" />
                      <span>{c.contact.copiedEmail}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{c.contact.copyEmail}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  data-cursor-expand
                  aria-expanded={briefOpen}
                  onClick={() => setBriefOpen((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F8FAFC] px-5 py-2.5 text-xs font-semibold text-[#05060A] transition-colors hover:bg-[#60A5FA]"
                >
                  <span>{briefOpen ? c.contact.briefToggleClose : c.contact.briefToggleOpen}</span>
                </button>
              </div>

              {/* Expandable Quick Brief (30 s) */}
              {briefOpen && (
                <form
                  onSubmit={handleBriefSubmit}
                  className="mt-8 w-full max-w-xl rounded-2xl border border-white/15 bg-[#0B0D14]/90 p-6 text-left backdrop-blur-xl sm:p-7"
                >
                  <div className="grid gap-4">
                    <div>
                      <label
                        htmlFor="cine-name"
                        className="block font-mono text-[11px] text-[#94A3B8] uppercase"
                      >
                        {c.contact.formNameLabel}
                      </label>
                      <input
                        id="cine-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={c.contact.formNamePlaceholder}
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#60A5FA] focus:outline-none"
                      />
                    </div>

                    <div>
                      <span className="block font-mono text-[11px] text-[#94A3B8] uppercase">
                        {c.contact.formTopicLabel}
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {c.contact.formTopics.map((topic, idx) => {
                          const active = selectedTopicIdx === idx;
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => setSelectedTopicIdx(idx)}
                              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                                active
                                  ? 'border-[#60A5FA] bg-[#60A5FA]/20 text-[#F8FAFC]'
                                  : 'border-white/15 bg-transparent text-[#94A3B8] hover:border-white/40 hover:text-[#F8FAFC]'
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="cine-msg"
                        className="block font-mono text-[11px] text-[#94A3B8] uppercase"
                      >
                        {c.contact.formMessageLabel}
                      </label>
                      <textarea
                        id="cine-msg"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={c.contact.formMessagePlaceholder}
                        className="mt-1.5 w-full resize-y rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#60A5FA] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6]"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>{c.contact.formSubmit}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 font-mono text-[11px] text-[#CBD5E1] transition-colors hover:border-white/40"
                      >
                        {copiedBrief ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#60A5FA]" />
                            <span>{c.contact.formCopied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{c.contact.formCopy}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              <p className="mt-7 font-mono text-[11px] text-[#94A3B8]">
                {c.contact.availability}
              </p>

              {/* Subdued links row */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-light text-[#CBD5E1]">
                {c.contact.links.map((link) => {
                  if (link.route) {
                    const href = getSubpageHref(link.route);
                    return (
                      <a
                        key={link.label}
                        href={href}
                        data-cursor-expand
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(href);
                        }}
                        className="transition-colors hover:text-[#F59E0B]"
                      >
                        {link.label}
                      </a>
                    );
                  }
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      data-cursor-expand
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#60A5FA]"
                    >
                      <span>{link.label}</span>
                      {link.external && <ArrowUpRight className="h-3.5 w-3.5" />}
                    </a>
                  );
                })}
              </div>

              {billingOpen && (
                <p className="mt-5 rounded-xl border border-white/10 bg-[#0B0D14]/80 px-4 py-2.5 font-mono text-[11px] text-[#94A3B8]">
                  {c.contact.billingDetail}
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Bottom fixed minimal bar (Copyright left + Billing toggle + TK % HUD right) */}
      <footer className="relative z-20 border-t border-white/10 bg-[#05060A]/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#94A3B8]">
            <span>{c.contact.copyright}</span>
            <button
              type="button"
              onClick={() => setBillingOpen((prev) => !prev)}
              className="cursor-pointer underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#F8FAFC]"
            >
              {c.contact.billingToggle}
            </button>
          </div>
          <span className="font-mono text-xs tracking-[0.2em] text-[#F8FAFC]">
            TK {scrollPercent}%
          </span>
        </div>
      </footer>

      {/* Dark Interactive Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#05060A]/80 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0D1017] p-6 text-[#F8FAFC] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label={c.projects.modalLabels.close}
              className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#94A3B8] transition-colors hover:border-white/40 hover:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-[11px] tracking-[0.2em] text-[#60A5FA] uppercase">
              {activeProject.badge}
            </p>
            <h3
              id="modal-project-title"
              className="mt-2 pr-10 font-condensed text-3xl font-bold tracking-tight uppercase sm:text-5xl"
            >
              {activeProject.name}
            </h3>

            <dl className="mt-6 grid gap-4 border-y border-white/10 py-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] tracking-widest text-[#64748B] uppercase">
                  {c.projects.modalLabels.role}
                </dt>
                <dd className="mt-1 text-sm text-[#E2E8F0]">{activeProject.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-widest text-[#64748B] uppercase">
                  {c.projects.modalLabels.period}
                </dt>
                <dd className="mt-1 font-mono text-sm text-[#F59E0B]">{activeProject.period}</dd>
              </div>
            </dl>

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-[#64748B] uppercase">
                  {c.projects.modalLabels.problem}
                </p>
                <p className="mt-1.5 text-[#CBD5E1]">{activeProject.problem}</p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-widest text-[#64748B] uppercase">
                  {c.projects.modalLabels.outcome}
                </p>
                <p className="mt-1.5 text-[#F8FAFC]">{activeProject.outcome}</p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-widest text-[#64748B] uppercase">
                  {c.projects.modalLabels.stack}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {activeProject.note && (
                <p className="rounded-xl border border-[#F59E0B]/25 bg-[#F59E0B]/10 px-4 py-2.5 text-xs text-[#FDE68A]">
                  {activeProject.note}
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
              {activeProject.caseStudySlug && (
                <a
                  href={getProjectPath(activeProject.caseStudySlug, language)}
                  onClick={(e) => {
                    e.preventDefault();
                    const slug = activeProject.caseStudySlug;
                    setActiveProject(null);
                    if (slug) navigate(getProjectPath(slug, language));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#05060A] transition-colors hover:bg-[#60A5FA]"
                >
                  <span>{c.projects.modalLabels.openCaseStudy}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}

              {activeProject.profileAnchor && (
                <a
                  href={`${getProfilePath(language)}#${activeProject.profileAnchor}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const anchor = activeProject.profileAnchor;
                    setActiveProject(null);
                    navigate(`${getProfilePath(language)}#${anchor}`);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                >
                  <span>{c.projects.modalLabels.openProfile}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                >
                  <span>{activeProject.liveLabel ?? c.projects.modalLabels.openLive}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {activeProject.repoUrl && (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#F8FAFC] hover:text-[#F8FAFC]"
                >
                  <span>{activeProject.repoLabel ?? c.projects.modalLabels.openRepo}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              <button
                type="button"
                onClick={() => openInquiryWithTopic(0)}
                className="ml-auto cursor-pointer font-mono text-[11px] text-[#60A5FA] transition-colors hover:text-[#F59E0B]"
              >
                {c.projects.modalLabels.inquire} →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
