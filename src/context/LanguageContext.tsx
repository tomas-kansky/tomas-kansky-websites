import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { BLOG_CONTENT } from '../data/blogContent';
import { PORTFOLIO_CONTENT } from '../data/portfolioContent';
import type { Language, PortfolioContent } from '../types/portfolio';
import { buildPathForRoute, useRouter } from './RouterContext';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  content: PortfolioContent;
}

const SITE_ORIGIN = 'https://tomas-kansky.cz';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function upsertMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attr, value);
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { route, switchLanguage } = useRouter();
  const language = route.language;
  const content = PORTFOLIO_CONTENT[language];

  useEffect(() => {
    const csPath = buildPathForRoute({ ...route, language: 'cs' });
    const enPath = buildPathForRoute({ ...route, language: 'en' });
    const currentPath = language === 'en' ? enPath : csPath;

    let pageTitle = content.meta.title;
    let pageDescription = content.meta.description;
    let ogType = 'website';

    if (route.kind === 'profile') {
      pageTitle = content.profileMeta.title;
      pageDescription = content.profileMeta.description;
    } else if (route.kind === 'services') {
      pageTitle = content.servicesMeta.title;
      pageDescription = content.servicesMeta.description;
    } else if (route.kind === 'blog') {
      const blog = BLOG_CONTENT[language];
      pageTitle = blog.meta.title;
      pageDescription = blog.meta.description;
    } else if (route.kind === 'blogPost') {
      const blog = BLOG_CONTENT[language];
      const matchedPost = blog.posts.find((post) => post.slug === route.slug);
      if (matchedPost) {
        pageTitle = matchedPost.seoTitle;
        pageDescription = matchedPost.seoDescription;
        ogType = 'article';
      }
    } else if (route.kind === 'project') {
      const matched = content.projects.items.find((item) => item.slug === route.slug);
      if (matched) {
        pageTitle = matched.detail.seoTitle;
        pageDescription = matched.detail.seoDescription;
      }
    }

    const canonicalUrl = `${SITE_ORIGIN}${currentPath === '/' ? '/' : currentPath}`;
    const csUrl = `${SITE_ORIGIN}${csPath === '/' ? '/' : csPath}`;
    const enUrl = `${SITE_ORIGIN}${enPath}`;

    document.documentElement.lang = language;
    document.documentElement.classList.toggle('theme-cinematic', route.kind === 'home');
    document.title = pageTitle;

    const themeColor =
      route.kind === 'home' ? '#05060A' : route.kind === 'project' ? '#0E1014' : '#F7F7F5';
    upsertMeta('meta[name="theme-color"]', 'content', themeColor);
    upsertMeta('meta[name="description"]', 'content', pageDescription);
    upsertMeta('link[rel="canonical"]', 'href', canonicalUrl);
    upsertMeta('link[rel="alternate"][hreflang="cs"]', 'href', csUrl);
    upsertMeta('link[rel="alternate"][hreflang="en"]', 'href', enUrl);
    upsertMeta('link[rel="alternate"][hreflang="x-default"]', 'href', csUrl);
    upsertMeta('meta[property="og:type"]', 'content', ogType);
    upsertMeta('meta[property="og:title"]', 'content', pageTitle);
    upsertMeta('meta[property="og:description"]', 'content', pageDescription);
    upsertMeta('meta[property="og:url"]', 'content', canonicalUrl);
    upsertMeta('meta[property="og:locale"]', 'content', language === 'cs' ? 'cs_CZ' : 'en_US');
    upsertMeta('meta[name="twitter:title"]', 'content', pageTitle);
    upsertMeta('meta[name="twitter:description"]', 'content', pageDescription);
  }, [route, language, content]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage: switchLanguage, content }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
