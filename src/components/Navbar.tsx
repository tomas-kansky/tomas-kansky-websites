import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../types/portfolio';

const SECTION_IDS = ['about', 'projects', 'tech-stack', 'experience', 'contact'] as const;

export function Navbar() {
  const { language, setLanguage, content } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const renderLanguageToggle = (compact = false) => (
    <div
      role="group"
      aria-label={content.a11y.switchLanguage}
      className="inline-flex items-center rounded-lg border border-[#1E293B] bg-[#0F1626] p-0.5"
    >
      {(['cs', 'en'] as Language[]).map((lang) => {
        const isActive = language === lang;
        const label = lang === 'cs' ? 'CZ' : 'EN';
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={isActive}
            className={`cursor-pointer rounded-md font-mono text-xs font-medium transition-colors ${
              compact ? 'px-2 py-1' : 'px-2.5 py-1'
            } ${
              isActive
                ? 'bg-[#38BDF8]/15 text-[#38BDF8] ring-1 ring-[#38BDF8]/40'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E293B]/90 bg-[#0B0F19]/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-md"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1E293B] bg-[#0F1626] font-mono text-xs font-semibold tracking-tight text-[#F8FAFC] transition-colors group-hover:border-[#38BDF8]/50">
            T<span className="text-[#38BDF8]">K</span>
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[#F8FAFC]">
              {content.nav.brand}
            </span>
            <span className="hidden font-mono text-[11px] text-[#64748B] sm:block">
              {content.nav.brandRole}
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6">
            {content.nav.links.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#38BDF8]'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3 border-l border-[#1E293B] pl-5">
            {renderLanguageToggle()}
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#0B0F19] transition-colors hover:bg-[#7DD3FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
            >
              {content.nav.cta}
            </a>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          {renderLanguageToggle(true)}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? content.a11y.closeMenu : content.a11y.openMenu}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#1E293B] bg-[#0F1626] text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#1E293B] bg-[#0B0F19]/95 px-4 py-4 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1">
            {content.nav.links.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#38BDF8]/10 text-[#38BDF8]'
                        : 'text-[#94A3B8] hover:bg-[#0F1626] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-3 flex w-full items-center justify-center rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-[#0B0F19] transition-colors hover:bg-[#7DD3FC]"
          >
            {content.nav.cta}
          </a>
        </div>
      )}
    </header>
  );
}
