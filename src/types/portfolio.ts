export type Language = 'cs' | 'en';

export type ProjectCategoryKey = 'all' | 'enterprise' | 'ai' | 'web';

export type TechDomainKey = 'salesforce' | 'ai' | 'backend' | 'devops';

export type DiagramSlug =
  | 'enterprise-telephony-crm'
  | 'agentic-design-framework'
  | 'dph-pipeline'
  | 'angrygains'
  | 'desktop-ai-apps'
  | 'zdrave-packy';

export type NavTarget =
  | { type: 'section'; id: 'about' | 'projects' | 'playground' | 'tech-stack' | 'experience' }
  | { type: 'route'; kind: 'services' | 'blog' | 'profile' };

export interface NavLinkItem {
  key: string;
  label: string;
  target: NavTarget;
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

export interface ProjectExternalLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: DiagramSlug;
  slug: DiagramSlug;
  index: string;
  category: Exclude<ProjectCategoryKey, 'all'>;
  categoryLabel: string;
  title: string;
  role: string;
  period: string;
  teamContext: string;
  scale: string;
  description: string;
  architecturalHighlight: string;
  techStack: string[];
  confidentialityNote?: string;
  externalLinks?: ProjectExternalLink[];
  detail: {
    seoTitle: string;
    seoDescription: string;
    challenge: string;
    constraints: string[];
    decisions: string[];
    architecture: string;
    outcomes: string[];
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
  location?: string;
  role: string;
  organization: string;
  description: string;
  isCurrent?: boolean;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  program: string;
  period?: string;
  type: 'degree' | 'certification';
  credentialId?: string;
  credentialUrl?: string;
  verifyLabel?: string;
  note?: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  context: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface PlaygroundItem {
  id: 'wordle' | 'snow-drive';
  title: string;
  status: 'live' | 'upcoming';
  statusLabel: string;
  subtitle: string;
  description: string;
  demonstrates: string[];
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  embedUrl?: string;
  openLabel?: string;
  repoLabel?: string;
  embedToggleOpen?: string;
  embedToggleClose?: string;
  embedDisclaimer?: string;
}

export interface ServicePackage {
  number: string;
  title: string;
  idealFor: string;
  description: string;
  deliverables: string[];
  typicalScope: string;
}

export type BlogPostSlug =
  | 'proc-subdomeny-misto-podstranek-pro-playground'
  | 'agentic-design-framework-pravidla-pro-ai-agenty';

export type BlogCategoryKey = 'all' | 'architecture' | 'ai' | 'salesforce';

export type BlogContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; label?: string; code: string }
  | { type: 'callout'; title: string; text: string };

export interface BlogPost {
  slug: BlogPostSlug;
  category: Exclude<BlogCategoryKey, 'all'>;
  categoryLabel: string;
  publishedAt: string;
  publishedLabel: string;
  readingTime: string;
  title: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  tags: string[];
  blocks: BlogContentBlock[];
}

export interface BlogContent {
  meta: {
    title: string;
    description: string;
  };
  eyebrow: string;
  title: string;
  subtitle: string;
  backHome: string;
  backToBlog: string;
  readMoreLabel: string;
  copyLinkLabel: string;
  linkCopiedLabel: string;
  prevPostLabel: string;
  nextPostLabel: string;
  emptyState: string;
  authorRole: string;
  authorBio: string;
  ctaHeading: string;
  ctaText: string;
  ctaButton: string;
  allFilterLabel: string;
  posts: BlogPost[];
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  servicesMeta: {
    title: string;
    description: string;
  };
  profileMeta: {
    title: string;
    description: string;
  };
  profileBanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    backToInteractive: string;
  };
  a11y: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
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
    trustLabel: string;
    trustItems: string[];
    portraitAlt: string;
    portraitCaption: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    photoAlt: string;
    photoCaption: string;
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
    caseStudyLabels: {
      backToProjects: string;
      copyLink: string;
      linkCopied: string;
      role: string;
      period: string;
      teamContext: string;
      scale: string;
      diagramLabel: string;
      challenge: string;
      constraints: string;
      decisions: string;
      architecture: string;
      outcomes: string;
      techStack: string;
      links: string;
      prevProject: string;
      nextProject: string;
      ctaHeading: string;
      ctaText: string;
      ctaButton: string;
    };
    items: ProjectItem[];
  };
  playground: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demonstratesLabel: string;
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
  proof: {
    eyebrow: string;
    title: string;
    testimonialLabel: string;
    certificationsLabel: string;
    testimonial: TestimonialItem;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    backHome: string;
    deliverablesLabel: string;
    scopeLabel: string;
    processTitle: string;
    processSteps: { number: string; title: string; text: string }[];
    packages: ServicePackage[];
    ctaHeading: string;
    ctaText: string;
    ctaButton: string;
    photoAlt: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    subtext: string;
    photoAlt: string;
    directContactNote: string;
    primaryEmailCta: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    engagementTitle: string;
    engagementFacts: FactLedgerItem[];
    formTitle: string;
    formSubtitle: string;
    formNameLabel: string;
    formNamePlaceholder: string;
    formEmailLabel: string;
    formEmailPlaceholder: string;
    formTopicLabel: string;
    formTopics: string[];
    formMessageLabel: string;
    formMessagePlaceholder: string;
    formSubmitLabel: string;
    formCopyBriefLabel: string;
    formCopiedBriefLabel: string;
    formNote: string;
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
