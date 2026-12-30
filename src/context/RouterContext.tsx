import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { BLOG_CONTENT } from '../data/blogContent';
import type { BlogPostSlug, DiagramSlug, Language } from '../types/portfolio';

export type RouteState =
  | { kind: 'home'; language: Language }
  | { kind: 'profile'; language: Language }
  | { kind: 'services'; language: Language }
  | { kind: 'blog'; language: Language }
  | { kind: 'blogPost'; language: Language; slug: BlogPostSlug }
  | { kind: 'project'; language: Language; slug: DiagramSlug };

const VALID_SLUGS: ReadonlySet<string> = new Set<DiagramSlug>([
  'enterprise-telephony-crm',
  'agentic-design-framework',
  'dph-pipeline',
  'angrygains',
  'desktop-ai-apps',
  'zdrave-packy',
]);

const VALID_BLOG_SLUGS: ReadonlySet<string> = new Set<BlogPostSlug>(
  BLOG_CONTENT.cs.posts.map((post) => post.slug)
);

export function parseRoute(pathname: string, search = ''): RouteState {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const queryLang = params.get('lang');

  if (cleanPath === '/en') {
    return { kind: 'home', language: 'en' };
  }

  if (cleanPath === '/profil') {
    return { kind: 'profile', language: 'cs' };
  }

  if (cleanPath === '/en/profile') {
    return { kind: 'profile', language: 'en' };
  }

  if (cleanPath === '/sluzby') {
    return { kind: 'services', language: 'cs' };
  }

  if (cleanPath === '/en/services') {
    return { kind: 'services', language: 'en' };
  }

  if (cleanPath === '/blog') {
    return { kind: 'blog', language: 'cs' };
  }

  if (cleanPath === '/en/blog') {
    return { kind: 'blog', language: 'en' };
  }

  const csBlogMatch = cleanPath.match(/^\/blog\/([^/]+)$/);
  if (csBlogMatch && VALID_BLOG_SLUGS.has(csBlogMatch[1])) {
    return { kind: 'blogPost', language: 'cs', slug: csBlogMatch[1] as BlogPostSlug };
  }

  const enBlogMatch = cleanPath.match(/^\/en\/blog\/([^/]+)$/);
  if (enBlogMatch && VALID_BLOG_SLUGS.has(enBlogMatch[1])) {
    return { kind: 'blogPost', language: 'en', slug: enBlogMatch[1] as BlogPostSlug };
  }

  const csProjectMatch = cleanPath.match(/^\/projekty\/([^/]+)$/);
  if (csProjectMatch && VALID_SLUGS.has(csProjectMatch[1])) {
    return { kind: 'project', language: 'cs', slug: csProjectMatch[1] as DiagramSlug };
  }

  const enProjectMatch = cleanPath.match(/^\/en\/projects\/([^/]+)$/);
  if (enProjectMatch && VALID_SLUGS.has(enProjectMatch[1])) {
    return { kind: 'project', language: 'en', slug: enProjectMatch[1] as DiagramSlug };
  }

  if (cleanPath === '/' && queryLang === 'en') {
    return { kind: 'home', language: 'en' };
  }

  if (cleanPath.startsWith('/en/')) {
    return { kind: 'home', language: 'en' };
  }

  return { kind: 'home', language: 'cs' };
}

export function buildPathForRoute(route: RouteState): string {
  if (route.kind === 'profile') {
    return route.language === 'en' ? '/en/profile' : '/profil';
  }
  if (route.kind === 'services') {
    return route.language === 'en' ? '/en/services' : '/sluzby';
  }
  if (route.kind === 'blog') {
    return route.language === 'en' ? '/en/blog' : '/blog';
  }
  if (route.kind === 'blogPost') {
    return route.language === 'en'
      ? `/en/blog/${route.slug}`
      : `/blog/${route.slug}`;
  }
  if (route.kind === 'project') {
    return route.language === 'en'
      ? `/en/projects/${route.slug}`
      : `/projekty/${route.slug}`;
  }
  return route.language === 'en' ? '/en' : '/';
}

export function getHomePath(lang: Language): string {
  return lang === 'en' ? '/en' : '/';
}

export function getProfilePath(lang: Language): string {
  return lang === 'en' ? '/en/profile' : '/profil';
}

export function getServicesPath(lang: Language): string {
  return lang === 'en' ? '/en/services' : '/sluzby';
}

export function getBlogPath(lang: Language): string {
  return lang === 'en' ? '/en/blog' : '/blog';
}

export function getBlogPostPath(slug: BlogPostSlug, lang: Language): string {
  return lang === 'en' ? `/en/blog/${slug}` : `/blog/${slug}`;
}

export function getProjectPath(slug: DiagramSlug, lang: Language): string {
  return lang === 'en' ? `/en/projects/${slug}` : `/projekty/${slug}`;
}

interface RouterContextValue {
  route: RouteState;
  pathname: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
  navigateToSection: (sectionId: string, lang?: Language) => void;
  switchLanguage: (nextLang: Language) => void;
}

const RouterContext = createContext<RouterContextValue | undefined>(undefined);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RouteState>(() => {
    if (typeof window === 'undefined') {
      return { kind: 'home', language: 'cs' };
    }
    return parseRoute(window.location.pathname, window.location.search);
  });

  // Normalize legacy /?lang=en query URL cleanly to /en
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (window.location.pathname === '/' && params.get('lang') === 'en') {
      const hash = window.location.hash || '';
      window.history.replaceState(null, '', `/en${hash}`);
      setRoute({ kind: 'home', language: 'en' });
    } else if (window.location.pathname === '/' && params.get('lang') === 'cs') {
      const hash = window.location.hash || '';
      window.history.replaceState(null, '', `/${hash}`);
      setRoute({ kind: 'home', language: 'cs' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const [pathWithQuery, hash] = to.split('#');
    const [pathnameOnly, searchOnly] = (pathWithQuery || '/').split('?');
    const cleanPath = pathnameOnly || '/';
    const search = searchOnly ? `?${searchOnly}` : '';
    const fullUrl = `${cleanPath}${search}${hash ? `#${hash}` : ''}`;

    if (options?.replace) {
      window.history.replaceState(null, '', fullUrl);
    } else {
      window.history.pushState(null, '', fullUrl);
    }

    const nextRoute = parseRoute(cleanPath, search);
    setRoute(nextRoute);

    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string, explicitLang?: Language) => {
      const lang = explicitLang ?? route.language;
      const profileSections = new Set(['about', 'projects', 'playground', 'tech-stack', 'experience']);
      const targetBasePath =
        profileSections.has(sectionId) && route.kind !== 'home'
          ? getProfilePath(lang)
          : getHomePath(lang);
      const targetKind =
        profileSections.has(sectionId) && route.kind !== 'home' ? 'profile' : 'home';

      if (route.kind === targetKind && route.language === lang) {
        window.history.replaceState(null, '', `${targetBasePath}#${sectionId}`);
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
      navigate(`${targetBasePath}#${sectionId}`);
    },
    [route, navigate]
  );

  const switchLanguage = useCallback(
    (nextLang: Language) => {
      if (nextLang === route.language) return;
      const nextPath = buildPathForRoute({ ...route, language: nextLang });
      const hash = route.kind === 'home' ? window.location.hash : '';
      window.history.pushState(null, '', `${nextPath}${hash}`);
      setRoute({ ...route, language: nextLang });
      try {
        window.localStorage.setItem('tk-lang', nextLang);
      } catch {
        // Ignore storage errors
      }
    },
    [route]
  );

  const value = useMemo<RouterContextValue>(
    () => ({
      route,
      pathname: buildPathForRoute(route),
      navigate,
      navigateToSection,
      switchLanguage,
    }),
    [route, navigate, navigateToSection, switchLanguage]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}
