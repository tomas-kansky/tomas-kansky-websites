import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  getBlogPath,
  getHomePath,
  getProfilePath,
  getServicesPath,
  useRouter,
} from '../context/RouterContext';
import type { Language, NavLinkItem } from '../types/portfolio';

const SECTION_IDS = ['about', 'projects', 'playground', 'experience', 'contact'] as const;

export function Navbar() {
  const { language, setLanguage, content } = useLanguage();
  const { route, navigate, navigateToSection } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    if (route.kind !== 'profile') {
      setActiveSection('');
      return;
    }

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
  }, [route.kind]);

  const getHref = (item: NavLinkItem): string => {
    if (item.target.type === 'route') {
      if (item.target.kind === 'profile') return getProfilePath(language);
      return item.target.kind === 'blog'
        ? getBlogPath(language)
        : getServicesPath(language);
    }
    return `${getProfilePath(language)}#${item.target.id}`;
  };

  const isNavActive = (item: NavLinkItem): boolean => {
    if (item.target.type === 'route') {
      if (item.target.kind === 'profile') {
        return route.kind === 'profile';
      }
      if (item.target.kind === 'blog') {
        return route.kind === 'blog' || route.kind === 'blogPost';
      }
      return route.kind === 'services';
    }
    if (route.kind === 'project' && item.target.id === 'projects') {
      return true;
    }
    return route.kind === 'profile' && activeSection === item.target.id;
  };

  const handleNavClick = (item: NavLinkItem, closeMobile = false) => {
    if (closeMobile) setMobileMenuOpen(false);
    if (item.target.type === 'route') {
      const dest =
        item.target.kind === 'profile'
          ? getProfilePath(language)
          : item.target.kind === 'blog'
            ? getBlogPath(language)
            : getServicesPath(language);
      navigate(dest);
    } else {
      navigateToSection(item.target.id, language);
    }
  };

  const renderLanguageToggle = (compact = false) => (
    <div
      role="group"
      aria-label={content.a11y.switchLanguage}
      className="inline-flex items-center rounded-full border border-[#E4E4DE] bg-[#FFFFFF] p-0.5"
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
            className={`cursor-pointer rounded-full font-mono text-xs font-medium transition-colors ${
              compact ? 'px-2.5 py-1' : 'px-3 py-1'
            } ${
              isActive
                ? 'bg-[#111215] text-[#F7F7F5]'
                : 'text-[#525866] hover:text-[#111215]'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4DE] bg-[#F7F7F5]/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href={getHomePath(language)}
          onClick={(e) => {
            e.preventDefault();
            navigate(getHomePath(language));
          }}
          className="group flex items-baseline gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <span className="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight text-[#111215]">
            <span>{content.nav.brand}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#2563EB] transition-transform group-hover:scale-125"
            />
          </span>
          <span className="hidden font-mono text-[11px] text-[#787F8E] xl:inline">
            {content.nav.brandMeta}
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-5">
            {content.nav.links.map((item) => {
              const isActive = isNavActive(item);
              return (
                <li key={item.key}>
                  <a
                    href={getHref(item)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item);
                    }}
                    className={`text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#2563EB]'
                        : 'text-[#525866] hover:text-[#111215]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3 border-l border-[#E4E4DE] pl-5">
            {renderLanguageToggle()}
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#111215] px-4 py-2 text-sm font-medium text-[#F7F7F5] transition-colors hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5]"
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
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E4E4DE] bg-[#FFFFFF] text-[#111215] transition-colors hover:border-[#111215]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E4E4DE] bg-[#F7F7F5] px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {content.nav.links.map((item) => {
              const isActive = isNavActive(item);
              return (
                <li key={item.key}>
                  <a
                    href={getHref(item)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item, true);
                    }}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2563EB]/10 text-[#2563EB]'
                        : 'text-[#525866] hover:bg-[#FFFFFF] hover:text-[#111215]'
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
            className="mt-3 flex w-full items-center justify-center rounded-full bg-[#111215] px-4 py-2.5 text-sm font-medium text-[#F7F7F5] transition-colors hover:bg-[#2563EB]"
          >
            {content.nav.cta}
          </a>
        </div>
      )}
    </header>
  );
}
