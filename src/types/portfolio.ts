export type Language = 'cs' | 'en';

export type ProjectCategoryKey = 'all' | 'enterprise' | 'ai' | 'web';

export type PillarIconKey = 'enterprise' | 'ai' | 'business';

export type TechDomainKey = 'salesforce' | 'ai' | 'backend' | 'devops';

export interface NavLinkItem {
  id: 'about' | 'projects' | 'tech-stack' | 'experience';
  label: string;
}

export interface SnapshotMetric {
  label: string;
  value: string;
}

export interface AboutPillar {
  icon: PillarIconKey;
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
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
    brandRole: string;
    links: NavLinkItem[];
    cta: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    quickLinksLabel: string;
    snapshotHeader: string;
    snapshotSubtitle: string;
    snapshotMetrics: SnapshotMetric[];
    snapshotFocusTitle: string;
    snapshotFocusItems: string[];
  };
  about: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    paragraphs: string[];
    pillars: AboutPillar[];
  };
  projects: {
    sectionIndex: string;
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
  techStack: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    domains: TechDomain[];
  };
  timeline: {
    sectionIndex: string;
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
    sectionIndex: string;
    eyebrow: string;
    headline: string;
    subtext: string;
    primaryEmailCta: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    directChannelsTitle: string;
    companyCardTitle: string;
    companyName: string;
    companyIcoLabel: string;
    companyIcoValue: string;
    companyLocation: string;
    email: string;
    githubDisplay: string;
    githubUrl: string;
    linkedinDisplay: string;
    linkedinUrl: string;
    footerCopyright: string;
    footerTagline: string;
  };
}
