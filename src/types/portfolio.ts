export type Language = 'cs' | 'en';

export type ProjectCategoryKey = 'all' | 'enterprise' | 'ai' | 'web';

export type TechDomainKey = 'salesforce' | 'ai' | 'backend' | 'devops';

export interface NavLinkItem {
  id: 'about' | 'projects' | 'playground' | 'tech-stack' | 'experience';
  label: string;
}

export interface FactLedgerItem {
  label: string;
  value: string;
}

export interface AboutPillar {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  category: Exclude<ProjectCategoryKey, 'all'>;
  categoryLabel: string;
  title: string;
  role: string;
  description: string;
  architecturalHighlight: string;
  techStack: string[];
  detail: {
    challenge: string;
    architecture: string;
    outcomes: string[];
    externalLink?: {
      label: string;
      url: string;
    };
  };
}

export interface PlaygroundItem {
  id: string;
  index: string;
  subdomain: string;
  url: string;
  statusLabel: string;
  title: string;
  description: string;
  craftLabel: string;
  craftSummary: string;
  techStack: string[];
  ctaLabel: string;
}

export interface TechDomain {
  key: TechDomainKey;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  description: string;
  isCurrent?: boolean;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  program: string;
  type: 'degree' | 'certification';
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
    closeModal: string;
  };
  nav: {
    brand: string;
    brandMeta: string;
    links: NavLinkItem[];
    cta: string;
  };
  hero: {
    eyebrow: string;
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    canvasHint: string;
    quickLinksLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    factsTitle: string;
    facts: FactLedgerItem[];
    pillars: AboutPillar[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: { key: ProjectCategoryKey; label: string }[];
    architecturalLabel: string;
    detailButtonLabel: string;
    modalLabels: {
      role: string;
      challenge: string;
      architecture: string;
      outcomes: string;
      techStack: string;
      close: string;
    };
    items: ProjectItem[];
  };
  playground: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: PlaygroundItem[];
  };
  techStack: {
    eyebrow: string;
    title: string;
    subtitle: string;
    domains: TechDomain[];
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    experienceHeading: string;
    educationHeading: string;
    currentBadge: string;
    degreeBadge: string;
    certificationBadge: string;
    experiences: ExperienceItem[];
    education: EducationItem[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    subtext: string;
    primaryEmailCta: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    directChannelsTitle: string;
    billingCardTitle: string;
    billingName: string;
    billingLegalForm: string;
    billingIcoLabel: string;
    billingIcoValue: string;
    billingAddressLabel: string;
    billingAddressValue: string;
    billingBaseLabel: string;
    billingBaseValue: string;
    email: string;
    githubDisplay: string;
    githubUrl: string;
    linkedinDisplay: string;
    linkedinUrl: string;
    footerCopyright: string;
    footerTagline: string;
  };
}
