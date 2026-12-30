import type { DiagramSlug, Language } from '../types/portfolio';

export interface RichSegment {
  text: string;
  bold?: boolean;
}

export interface HeadlineLine {
  text: string;
  outline?: boolean;
}

export interface CinematicSolutionItem {
  number: string;
  title: string;
  tag: string;
  topicIndex: number;
}

export interface CinematicExpertiseColumn {
  title: string;
  items: string[];
}

export interface CinematicProjectItem {
  id: string;
  name: string;
  outline?: boolean;
  badge: string;
  role: string;
  period: string;
  problem: string;
  stack: string[];
  outcome: string;
  caseStudySlug?: DiagramSlug;
  profileAnchor?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
  note?: string;
}

export interface CinematicContent {
  header: {
    brand: string;
    talkCta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    sectionsHeading: string;
    subpagesHeading: string;
    sectionLinks: { id: string; label: string }[];
    subpageLinks: { kind: 'profile' | 'services' | 'blog'; label: string; hint: string }[];
  };
  hero: {
    eyebrow: string;
    lines: HeadlineLine[];
    subtitle: RichSegment[];
    primaryCta: string;
    secondaryCta: string;
    profileLinkLabel: string;
    trustItems: string[];
  };
  manifesto: string;
  about: {
    title: string;
    paragraphs: RichSegment[][];
    profileCta: string;
  };
  solutions: {
    title: string;
    subtitle: RichSegment[];
    items: CinematicSolutionItem[];
    servicesCta: string;
  };
  expertise: {
    marqueePrefix: string;
    marqueeOutline: string;
    columns: CinematicExpertiseColumn[];
  };
  projects: {
    lines: HeadlineLine[];
    subtitle: RichSegment[];
    clickHint: string;
    rows: CinematicProjectItem[][];
    modalLabels: {
      role: string;
      period: string;
      problem: string;
      stack: string;
      outcome: string;
      openCaseStudy: string;
      openProfile: string;
      openLive: string;
      openRepo: string;
      inquire: string;
      close: string;
    };
  };
  contact: {
    prompt: string;
    email: string;
    copyEmail: string;
    copiedEmail: string;
    briefToggleOpen: string;
    briefToggleClose: string;
    availability: string;
    formNameLabel: string;
    formNamePlaceholder: string;
    formTopicLabel: string;
    formTopics: string[];
    formMessageLabel: string;
    formMessagePlaceholder: string;
    formSubmit: string;
    formCopy: string;
    formCopied: string;
    links: { label: string; href: string; external?: boolean; route?: 'profile' | 'services' | 'blog' }[];
    copyright: string;
    billingToggle: string;
    billingDetail: string;
  };
}

export const CINEMATIC_CONTENT: Record<Language, CinematicContent> = {
  cs: {
    header: {
      brand: 'KANSKÝ',
      talkCta: 'Napiš mi',
      openMenuLabel: 'Otevřít menu',
      closeMenuLabel: 'Zavřít menu',
      sectionsHeading: 'Sekce stránky',
      subpagesHeading: 'Podstránky & detail',
      sectionLinks: [
        { id: 'home', label: 'Úvod' },
        { id: 'about', label: 'O mně' },
        { id: 'solutions', label: 'Řešení' },
        { id: 'expertise', label: 'Technologie' },
        { id: 'projects', label: 'Projekty' },
        { id: 'contact', label: 'Kontakt' },
      ],
      subpageLinks: [
        { kind: 'profile', label: 'Profil & plné CV', hint: 'Fotky, časová osa, Playground & reference' },
        { kind: 'services', label: 'B2B Služby', hint: 'Rozsah spolupráce & dodávky' },
        { kind: 'blog', label: 'Blog', hint: 'Technické poznámky z vývoje' },
      ],
    },
    hero: {
      eyebrow: 'OSVČ · IČO 22202749 · Brno / Praha / Remote EU',
      lines: [
        { text: 'STAVÍM', outline: true },
        { text: 'SOFTWARE,' },
        { text: 'CO FUNGUJE' },
      ],
      subtitle: [
        { text: 'Píšu ' },
        { text: 'kód a architekturu', bold: true },
        { text: ' na pomezí ' },
        { text: 'Salesforce, backendu a AI', bold: true },
        { text: '. Pomáhám firmám stavět systémy, které ' },
        { text: 'ustojí reálný provoz', bold: true },
        { text: ' a šetří lidem rutinu.' },
      ],
      primaryCta: 'Probrat projekt',
      secondaryCta: 'Vybrané projekty',
      profileLinkLabel: 'Plné CV & reference',
      trustItems: [
        '5+ let praxe',
        'Česká spořitelna',
        'Keysight Technologies',
        'ESI Group',
        'CGI',
        'Agentforce Certified',
      ],
    },
    manifesto:
      'PROPOJUJI OBCHOD, ARCHITEKTURU A KÓD DO SYSTÉMŮ, KTERÉ V PROVOZU PROSTĚ DRŽÍ — BEZ ZBYTEČNÝCH VRSTEV MEZI ZADÁNÍM A VÝSLEDKEM.',
    about: {
      title: 'O MNĚ',
      paragraphs: [
        [
          { text: 'Jsem ' },
          { text: 'Tomáš Kanský', bold: true },
          { text: ', nezávislý vývojář a IT architekt (OSVČ, IČO 22202749), který působí mezi ' },
          { text: 'Brnem a Prahou', bold: true },
          { text: '. V České spořitelně navrhuji ' },
          { text: 'CRM architekturu a telefonii na Salesforce', bold: true },
          { text: ', po večerech vedu kurzy jako ' },
          { text: 'IT Coach v Czechitas', bold: true },
          { text: ' a rozšiřuji technický základ studiem Softwarového vývoje na Unicorn University.' },
        ],
        [
          { text: 'Za sebou mám přes ' },
          { text: '5 let praxe', bold: true },
          { text: ' včetně post-akviziční CPQ migrace z ESI Group do Keysight Technologies, vzdělání v ' },
          { text: 'Managementu obchodu', bold: true },
          { text: ' i vlastní e-commerce projekt. Kód neberu jako sport sám pro sebe — má ' },
          { text: 'řešit konkrétní byznysový problém', bold: true },
          { text: '.' },
        ],
      ],
      profileCta: 'Otevřít kompletní profil, fotky, certifikace & LinkedIn referenci',
    },
    solutions: {
      title: 'ŘEŠENÍ',
      subtitle: [
        { text: 'Stavím ' },
        { text: 'CRM, webové a interní nástroje', bold: true },
        { text: ' tak, aby se do nich dalo bezpečně sahat i za dva roky. Žádné přepálené buzzwordy ani vrstvy zbytečných manažerů — od ' },
        { text: 'čistého návrhu a integrací', bold: true },
        { text: ' až po ' },
        { text: 'AI automatizaci', bold: true },
        { text: ', která sundá z týmu opakovanou ruční práci.' },
      ],
      items: [
        {
          number: '01',
          title: 'Salesforce architektura, CPQ & enterprise integrace',
          tag: 'Apex · LWC · Kafka · Migrace',
          topicIndex: 0,
        },
        {
          number: '02',
          title: 'AI agenti, MCP workflow & automatizace operativy',
          tag: 'Gemini API · Agentforce · Validace',
          topicIndex: 1,
        },
        {
          number: '03',
          title: 'Rychlé weby, MVP & technický consulting',
          tag: 'React · TypeScript · Cloudflare Workers',
          topicIndex: 2,
        },
      ],
      servicesCta: 'Detailní rozsah B2B služeb & postup spolupráce',
    },
    expertise: {
      marqueePrefix: 'Technologie &',
      marqueeOutline: 'záběr',
      columns: [
        {
          title: 'Architektura & Produkt',
          items: [
            'Technická strategie & B2B zadání',
            'Systémové integrace (REST, Kafka)',
            'Návrh procesů, rolí a bezpečnosti',
            'Školení & mentoring (Czechitas)',
          ],
        },
        {
          title: 'Salesforce',
          items: [
            'Apex & Lightning Web Components',
            'Salesforce CPQ, Conga & Logik.io',
            'Sales & Service Cloud, Omni-Channel',
            'Post-akviziční migrace orgů',
            'Agentforce & Data Cloud',
            'Copado & GitHub Actions CI/CD',
          ],
        },
        {
          title: 'Full-stack & Cloud',
          items: [
            'TypeScript & React 19',
            'Java (Spring Boot) & C#',
            'Rust & Tauri v2 desktop aplikace',
            'Python & SQL (PostgreSQL)',
            'Cloudflare Workers, D1 & Docker',
            'Three.js & interaktivní WebGL',
          ],
        },
        {
          title: 'AI & Automatizace',
          items: [
            'Agentic Design Framework & MCP',
            'Gemini Multimodal Live API',
            'Lokální i cloudové LLM (Ollama)',
            'Strukturovaná extrakce & XML/JSON',
            'Google Apps Script automatizace',
            'Řízený AI-assisted vývoj',
          ],
        },
      ],
    },
    projects: {
      lines: [
        { text: 'JEDEN ČLOVĚK,' },
        { text: 'ŽÁDNÁ', outline: true },
        { text: 'ZBYTEČNÁ VRSTVA' },
      ],
      subtitle: [
        { text: 'Pracuji ' },
        { text: 'napřímo a remote', bold: true },
        { text: ' v režimu, který funguje i na velkých bankovních a mezinárodních projektech. Většinu věcí odnavrhnu a nakóduju sám bez přenosových ztrát — a když projekt potřebuje grafiku, 3D nebo další ruce, ' },
        { text: 'přiberu prověřené specialisty', bold: true },
        { text: ' přesně na daný úkol.' },
      ],
      clickHint: 'Kliknutím na projekt zobrazíš problém, stack a výsledek',
      rows: [
        [
          {
            id: 'ceska-sporitelna',
            name: 'Česká spořitelna',
            badge: 'Enterprise CRM · Telefonie',
            role: 'Senior Salesforce Developer (kontraktor via Team8)',
            period: '05/2026 – současnost',
            problem:
              'Integrace nové generace bankovní telefonie přímo do prostředí Service Cloud kontaktního centra s vysokými nároky na dostupnost, role a bezpečnost.',
            stack: ['Salesforce Service Cloud', 'Apex', 'LWC', 'Apache Kafka', 'MS Teams SDK', 'GitHub Actions'],
            outcome:
              'Plynulé odbavování hovorů uvnitř CRM, správa oprávnění a napojení na interní mikroslužby včetně CI/CD automatizace.',
            caseStudySlug: 'enterprise-telephony-crm',
          },
          {
            id: 'keysight-esi',
            name: 'Keysight & ESI',
            outline: true,
            badge: 'CPQ & Post-akviziční migrace',
            role: 'Salesforce Developer',
            period: '04/2023 – 05/2026',
            problem:
              'Po akvizici ESI Group společností Keysight Technologies bylo nutné sladit data, cenotvorbu CPQ a obchodní procesy napříč dvěma prostředími.',
            stack: ['Salesforce CPQ', 'Sales Cloud', 'Service Cloud', 'Conga', 'Logik.io', 'Data Migration'],
            outcome:
              '3+ roky rozvoje globálního CRM/CPQ a klíčový podíl na migraci prostředí ESI do infrastruktury Keysight ve spolupráci s konzultanty Salesforce Inc.',
            profileAnchor: 'experience',
          },
          {
            id: 'cgi-sodexo',
            name: 'CGI · Sodexo',
            badge: 'Enterprise Sales & CPQ',
            role: 'Salesforce Developer / Analyst',
            period: '10/2021 – 03/2023',
            problem:
              'Zavedení a rozvoj prodejních a cenotvorných (CPQ) procesů s napojením na okolní podnikové systémy pro mezinárodního klienta.',
            stack: ['Salesforce Sales Cloud', 'Salesforce CPQ', 'Apex', 'SOQL', 'REST API'],
            outcome:
              'Stabilní dodávka konfigurací, technické analýzy i integrací v úzkém konzultačním týmu v Brně.',
            profileAnchor: 'experience',
          },
          {
            id: 'zdrave-packy',
            name: 'Zdravé Packy',
            outline: true,
            badge: 'Web & Technické SEO',
            role: 'Web Developer & Konzultant',
            period: '2026',
            problem:
              'Specializovaná veterinární fyzioterapie potřebovala rychlou, mobilně čistou prezentaci s jasnou strukturou služeb a lokální viditelností ve vyhledávání.',
            stack: ['React', 'TypeScript', 'Technical SEO', 'Google Search Console'],
            outcome:
              'Produkční web zdravepacky.cz s rychlým načítáním, čistou sémantikou a nastavenou indexací.',
            caseStudySlug: 'zdrave-packy',
            liveUrl: 'https://zdravepacky.cz',
            liveLabel: 'zdravepacky.cz',
          },
        ],
        [
          {
            id: 'agentic-framework',
            name: 'Agentic Framework',
            outline: true,
            badge: 'AI Workflow & Standardy',
            role: 'Autor & Architekt',
            period: '2026',
            problem:
              'Při paralelním vývoji více repozitářů s AI coding agenty se rychle rozchází styl commitů, bezpečnostní hygiena i sledovatelnost práce.',
            stack: ['AI Agents', 'MCP', 'AGENTS.md', 'Skills', 'Git Workflow'],
            outcome:
              'Zero-Footprint metodika s centrálními pravidly, modulárními skills a auditovatelnými denními Work Logy.',
            caseStudySlug: 'agentic-design-framework',
            repoUrl: 'https://github.com/tomas-kansky',
            repoLabel: 'GitHub profil',
            note: 'Samotný framework je v soukromém repozitáři — odkaz vede na veřejný GitHub profil.',
          },
          {
            id: 'dph-pipeline',
            name: 'DPH AI Pipeline',
            badge: 'LLM Extrakce & Validace',
            role: 'Architekt & Vývojář',
            period: '2025 – 2026',
            problem:
              'Ruční přepisování měsíčních faktur a příprava podkladů pro přiznání k DPH a Kontrolní hlášení zabíraly hodiny a sváděly k chybám.',
            stack: ['Google Apps Script', 'Gemini API', 'JSON/XML', 'Deterministická validace'],
            outcome:
              'End-to-end pipeline, která odděluje LLM extrakci od přísné validační logiky před finálním exportem.',
            caseStudySlug: 'dph-pipeline',
          },
          {
            id: 'desktop-ai-apps',
            name: 'Desktop & Voice AI',
            outline: true,
            badge: 'Tauri v2 · Rust · Gemini Live',
            role: 'Full-Stack Developer',
            period: '2025 – 2026',
            problem:
              'Spojení nativního desktopového výkonu, multimodálního AI hlasu v reálném čase a cloudové správy úloh bez těžkých Electron binárek.',
            stack: ['Tauri v2', 'Rust', 'React', 'Gemini Multimodal Live API', 'Cloudflare Workers & D1'],
            outcome:
              'Sada desktopových nástrojů včetně veřejného open-source projektu quest-lock-gate.',
            caseStudySlug: 'desktop-ai-apps',
            repoUrl: 'https://github.com/tomas-kansky/quest-lock-gate',
            repoLabel: 'Repo: quest-lock-gate',
          },
          {
            id: 'ci-retrospective',
            name: 'CI-Retrospective',
            badge: 'Open-Source Web App',
            role: 'Autor & Vývojář',
            period: '2026',
            problem:
              'Týmové retrospektivy potřebují rychlý a přehledný nástroj pro sběr zpětné vazby bez složitého nastavování.',
            stack: ['TypeScript', 'React', 'GitHub'],
            outcome: 'Veřejný repozitář pro týmovou práci a sdílení zpětné vazby.',
            repoUrl: 'https://github.com/tomas-kansky/CI-Retrospective',
            repoLabel: 'Repo: CI-Retrospective',
          },
        ],
        [
          {
            id: 'angrygains',
            name: 'AngryGains.cz',
            badge: 'E-commerce & Vlastní značka',
            role: 'Spoluzakladatel & jednatel (Advanthon s.r.o.)',
            period: '2023 – současnost',
            problem:
              'Vybudovat vlastní D2C značku čisté sportovní výživy od receptur a legislativy až po automatizovaný provoz e-shopu.',
            stack: ['Shoptet', 'Automatizace objednávek', 'Produktové řízení', 'Performance Marketing'],
            outcome:
              'Živý e-shop angrygains.cz s praktickým přesahem do reálné ekonomiky, logistiky i marketingu.',
            caseStudySlug: 'angrygains',
            liveUrl: 'https://www.angrygains.cz',
            liveLabel: 'angrygains.cz',
          },
          {
            id: 'czechitas',
            name: 'Czechitas',
            outline: true,
            badge: 'IT Coach & Mentoring',
            role: 'IT Coach / Mentor',
            period: '01/2026 – současnost',
            problem:
              'Pomoci lidem měnícím kariéru do IT pochopit praktické principy vývoje, dekompozice problémů a čitelného kódu.',
            stack: ['Java', 'C#', 'SQL', 'Salesforce', 'AI nástroje'],
            outcome:
              'Pravidelný mentoring a technické vedení v Brně s důrazem na reálné týmové návyky.',
            profileAnchor: 'experience',
          },
          {
            id: 'drift-rally',
            name: 'Drift Rally 3D',
            badge: '3D Fyzika · Subdoména',
            role: 'Autor & Vývojář',
            period: '2026',
            problem:
              'Vyzkoušet si reálnou 3D fyziku vozidla (AWD odpružení, drift, skoky) přímo v prohlížeči na samostatné subdoméně.',
            stack: ['Three.js', 'cannon-es', 'React', 'TypeScript', 'Cloudflare Workers'],
            outcome:
              'Interaktivní hra rally.tomas-kansky.cz s časovkou přes 8 bran, rekordy i embeddingem do Playgroundu.',
            liveUrl: 'https://rally.tomas-kansky.cz',
            liveLabel: 'rally.tomas-kansky.cz',
            repoUrl: 'https://github.com/tomas-kansky/tomas-kansky-websites-drift-rally',
            repoLabel: 'GitHub',
          },
          {
            id: 'cz-wordle',
            name: 'CZ Wordle',
            outline: true,
            badge: 'Webová hra · Subdoména',
            role: 'Autor & Vývojář',
            period: '2026',
            problem:
              'Postavit svižnou českou slovní hru na 4 písmena s plnou diakritikou jako izolovaný modulární projekt.',
            stack: ['Cloudflare Workers', 'React', 'TypeScript', 'localStorage'],
            outcome:
              'Živá aplikace wordle.tomas-kansky.cz s denní výzvou, volným režimem a lokálními statistikami.',
            liveUrl: 'https://wordle.tomas-kansky.cz',
            liveLabel: 'wordle.tomas-kansky.cz',
            repoUrl: 'https://github.com/tomas-kansky/cz-wordle',
            repoLabel: 'GitHub',
          },
        ],
      ],
      modalLabels: {
        role: 'Role',
        period: 'Období',
        problem: 'Problém / kontext',
        stack: 'Použitý stack',
        outcome: 'Výsledek',
        openCaseStudy: 'Celá case study',
        openProfile: 'Zobrazit v profilu',
        openLive: 'Otevřít živý web',
        openRepo: 'GitHub',
        inquire: 'Poptat podobný projekt',
        close: 'Zavřít',
      },
    },
    contact: {
      prompt: 'máš projekt, integraci nebo nápad?',
      email: 'info@tomas-kansky.cz',
      copyEmail: 'Kopírovat e-mail',
      copiedEmail: 'Zkopírováno',
      briefToggleOpen: 'Rychlé zadání (30 s)',
      briefToggleClose: 'Skrýt rychlé zadání',
      availability: 'OSVČ · IČO 22202749 · Brno / Praha / Remote EU · odpověď do 24 h v pracovní dny',
      formNameLabel: 'Jméno / firma',
      formNamePlaceholder: 'Jana Nováková, Acme s.r.o.',
      formTopicLabel: 'Téma',
      formTopics: ['Salesforce / CPQ', 'AI & automatizace', 'Web / MVP', 'Konzultace / mentoring'],
      formMessageLabel: 'Stručně o projektu',
      formMessagePlaceholder: 'Co řešíte, jaký je cíl a přibližný termín...',
      formSubmit: 'Otevřít připravený e-mail',
      formCopy: 'Zkopírovat zadání',
      formCopied: 'Zadání zkopírováno',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tomas-kansky/', external: true },
        { label: 'GitHub', href: 'https://github.com/tomas-kansky', external: true },
        { label: 'Plný profil & CV', href: '/profil', route: 'profile' },
        { label: 'Služby', href: '/sluzby', route: 'services' },
        { label: 'Blog', href: '/blog', route: 'blog' },
      ],
      copyright: '© 2026 Tomáš Kanský · IČO 22202749',
      billingToggle: 'Fakturační údaje',
      billingDetail: 'Fyzická osoba podnikající dle živnostenského zákona · U Mlýnka 1072/6a, 664 91 Oslavany',
    },
  },
  en: {
    header: {
      brand: 'KANSKÝ',
      talkCta: "Let's talk",
      openMenuLabel: 'Open menu',
      closeMenuLabel: 'Close menu',
      sectionsHeading: 'On this page',
      subpagesHeading: 'Subpages & detail',
      sectionLinks: [
        { id: 'home', label: 'Intro' },
        { id: 'about', label: 'About' },
        { id: 'solutions', label: 'Solutions' },
        { id: 'expertise', label: 'Expertise' },
        { id: 'projects', label: 'Projects' },
        { id: 'contact', label: 'Contact' },
      ],
      subpageLinks: [
        { kind: 'profile', label: 'Profile & Full CV', hint: 'Photos, timeline, Playground & references' },
        { kind: 'services', label: 'B2B Services', hint: 'Engagement scope & delivery' },
        { kind: 'blog', label: 'Blog', hint: 'Practical engineering notes' },
      ],
    },
    hero: {
      eyebrow: 'Independent Contractor · ID 22202749 · Brno / Prague / Remote EU',
      lines: [
        { text: 'BUILDING', outline: true },
        { text: 'SOFTWARE' },
        { text: 'THAT HOLDS UP' },
      ],
      subtitle: [
        { text: 'I craft ' },
        { text: 'code and architecture', bold: true },
        { text: ' across ' },
        { text: 'Salesforce, backend, and AI', bold: true },
        { text: '. Helping companies ship systems that ' },
        { text: 'survive real production load', bold: true },
        { text: ' and eliminate manual busywork.' },
      ],
      primaryCta: 'Discuss a project',
      secondaryCta: 'Selected work',
      profileLinkLabel: 'Full CV & references',
      trustItems: [
        '5+ yrs experience',
        'Česká spořitelna',
        'Keysight Technologies',
        'ESI Group',
        'CGI',
        'Agentforce Certified',
      ],
    },
    manifesto:
      'BRIDGING BUSINESS, ARCHITECTURE, AND CODE INTO SYSTEMS THAT HOLD UP IN PRODUCTION — WITH ZERO FLUFF BETWEEN BRIEF AND DELIVERY.',
    about: {
      title: 'ABOUT',
      paragraphs: [
        [
          { text: 'I am ' },
          { text: 'Tomáš Kanský', bold: true },
          { text: ', an independent developer and IT architect (ID 22202749) working between ' },
          { text: 'Brno and Prague', bold: true },
          { text: '. At Česká spořitelna I design ' },
          { text: 'Salesforce CRM architecture and telephony integrations', bold: true },
          { text: ', mentor future developers as an ' },
          { text: 'IT Coach at Czechitas', bold: true },
          { text: ', and deepen my foundations through Software Development studies at Unicorn University.' },
        ],
        [
          { text: 'With ' },
          { text: '5+ years of enterprise delivery', bold: true },
          { text: ' including the post-acquisition CPQ migration from ESI Group to Keysight Technologies, a degree in ' },
          { text: 'Business Management', bold: true },
          { text: ', and my own e-commerce brand, I treat code as a tool to ' },
          { text: 'solve concrete business problems', bold: true },
          { text: '.' },
        ],
      ],
      profileCta: 'Open full profile, photos, certifications & LinkedIn recommendation',
    },
    solutions: {
      title: 'SOLUTIONS',
      subtitle: [
        { text: 'I build ' },
        { text: 'CRM, web, and internal tools', bold: true },
        { text: ' that teams can safely evolve two years from now. No hype-driven buzzwords or unnecessary agency layers — from ' },
        { text: 'clean architecture and integrations', bold: true },
        { text: ' to ' },
        { text: 'AI automation', bold: true },
        { text: ' that removes repetitive manual work.' },
      ],
      items: [
        {
          number: '01',
          title: 'Salesforce architecture, CPQ & enterprise integrations',
          tag: 'Apex · LWC · Kafka · Migrations',
          topicIndex: 0,
        },
        {
          number: '02',
          title: 'AI agents, MCP workflows & operations automation',
          tag: 'Gemini API · Agentforce · Validation',
          topicIndex: 1,
        },
        {
          number: '03',
          title: 'Fast websites, MVPs & technical consulting',
          tag: 'React · TypeScript · Cloudflare Workers',
          topicIndex: 2,
        },
      ],
      servicesCta: 'Detailed B2B service packages & collaboration flow',
    },
    expertise: {
      marqueePrefix: 'Area of',
      marqueeOutline: 'expertise',
      columns: [
        {
          title: 'Architecture & Product',
          items: [
            'Technical strategy & B2B scoping',
            'System integrations (REST, Kafka)',
            'Process, role & security design',
            'Training & mentoring (Czechitas)',
          ],
        },
        {
          title: 'Salesforce',
          items: [
            'Apex & Lightning Web Components',
            'Salesforce CPQ, Conga & Logik.io',
            'Sales & Service Cloud, Omni-Channel',
            'Post-acquisition org migrations',
            'Agentforce & Data Cloud',
            'Copado & GitHub Actions CI/CD',
          ],
        },
        {
          title: 'Full-stack & Cloud',
          items: [
            'TypeScript & React 19',
            'Java (Spring Boot) & C#',
            'Rust & Tauri v2 desktop apps',
            'Python & SQL (PostgreSQL)',
            'Cloudflare Workers, D1 & Docker',
            'Three.js & interactive WebGL',
          ],
        },
        {
          title: 'AI & Automation',
          items: [
            'Agentic Design Framework & MCP',
            'Gemini Multimodal Live API',
            'Local & cloud LLMs (Ollama)',
            'Structured extraction & XML/JSON',
            'Google Apps Script automation',
            'Governed AI-assisted engineering',
          ],
        },
      ],
    },
    projects: {
      lines: [
        { text: 'ONE ENGINEER,' },
        { text: 'ZERO', outline: true },
        { text: 'AGENCY LAYERS' },
      ],
      subtitle: [
        { text: 'I work ' },
        { text: 'directly and remotely', bold: true },
        { text: ' in setups that scale to demanding banking and international programs. Most work I design and ship solo with zero handoff loss — and when a project needs design, 3D, or extra hands, I ' },
        { text: 'bring in trusted specialists', bold: true },
        { text: ' for that exact scope.' },
      ],
      clickHint: 'Click any project to inspect the problem, stack, and outcome',
      rows: [
        [
          {
            id: 'ceska-sporitelna',
            name: 'Česká spořitelna',
            badge: 'Enterprise CRM · Telephony',
            role: 'Senior Salesforce Developer (contractor via Team8)',
            period: '05/2026 – present',
            problem:
              'Integrating next-generation banking telephony directly into the Service Cloud contact center under strict uptime, role, and security requirements.',
            stack: ['Salesforce Service Cloud', 'Apex', 'LWC', 'Apache Kafka', 'MS Teams SDK', 'GitHub Actions'],
            outcome:
              'Real-time call handling inside CRM, permission governance, and microservice integration backed by CI/CD automation.',
            caseStudySlug: 'enterprise-telephony-crm',
          },
          {
            id: 'keysight-esi',
            name: 'Keysight & ESI',
            outline: true,
            badge: 'CPQ & Post-Acquisition Migration',
            role: 'Salesforce Developer',
            period: '04/2023 – 05/2026',
            problem:
              'Following Keysight Technologies’ acquisition of ESI Group, Salesforce data, CPQ pricing, and sales workflows had to be consolidated across environments.',
            stack: ['Salesforce CPQ', 'Sales Cloud', 'Service Cloud', 'Conga', 'Logik.io', 'Data Migration'],
            outcome:
              '3+ years evolving global CRM/CPQ and a key role migrating ESI into Keysight infrastructure alongside Salesforce Inc. consultants.',
            profileAnchor: 'experience',
          },
          {
            id: 'cgi-sodexo',
            name: 'CGI · Sodexo',
            badge: 'Enterprise Sales & CPQ',
            role: 'Salesforce Developer / Analyst',
            period: '10/2021 – 03/2023',
            problem:
              'Delivering sales and CPQ pricing processes connected to surrounding enterprise systems for an international client.',
            stack: ['Salesforce Sales Cloud', 'Salesforce CPQ', 'Apex', 'SOQL', 'REST API'],
            outcome:
              'Reliable delivery of configuration, technical analysis, and integrations inside a lean consulting squad in Brno.',
            profileAnchor: 'experience',
          },
          {
            id: 'zdrave-packy',
            name: 'Zdravé Packy',
            outline: true,
            badge: 'Web & Technical SEO',
            role: 'Web Developer & Consultant',
            period: '2026',
            problem:
              'A specialized veterinary physiotherapy clinic needed a fast, mobile-first site with clear treatment structure and strong local search visibility.',
            stack: ['React', 'TypeScript', 'Technical SEO', 'Google Search Console'],
            outcome:
              'Production site zdravepacky.cz with instant loading, clean semantics, and verified search indexing.',
            caseStudySlug: 'zdrave-packy',
            liveUrl: 'https://zdravepacky.cz',
            liveLabel: 'zdravepacky.cz',
          },
        ],
        [
          {
            id: 'agentic-framework',
            name: 'Agentic Framework',
            outline: true,
            badge: 'AI Workflow & Standards',
            role: 'Author & Architect',
            period: '2026',
            problem:
              'Running AI coding agents across multiple repositories quickly leads to drifting commit styles, security mistakes, and lost traceability.',
            stack: ['AI Agents', 'MCP', 'AGENTS.md', 'Skills', 'Git Workflow'],
            outcome:
              'Zero-footprint methodology combining centralized rules, modular workspace skills, and auditable daily Work Logs.',
            caseStudySlug: 'agentic-design-framework',
            repoUrl: 'https://github.com/tomas-kansky',
            repoLabel: 'GitHub profile',
            note: 'The framework repository itself is private — this link points to my public GitHub profile.',
          },
          {
            id: 'dph-pipeline',
            name: 'DPH AI Pipeline',
            badge: 'LLM Extraction & Validation',
            role: 'Architect & Developer',
            period: '2025 – 2026',
            problem:
              'Manual invoice entry for monthly Czech VAT filings and ledger control reports wasted hours and introduced avoidable errors.',
            stack: ['Google Apps Script', 'Gemini API', 'JSON/XML', 'Deterministic Validation'],
            outcome:
              'End-to-end pipeline separating LLM extraction from strict deterministic validation before export.',
            caseStudySlug: 'dph-pipeline',
          },
          {
            id: 'desktop-ai-apps',
            name: 'Desktop & Voice AI',
            outline: true,
            badge: 'Tauri v2 · Rust · Gemini Live',
            role: 'Full-Stack Developer',
            period: '2025 – 2026',
            problem:
              'Combining native desktop performance, real-time multimodal voice AI, and cloud task orchestration without bloated Electron bundles.',
            stack: ['Tauri v2', 'Rust', 'React', 'Gemini Multimodal Live API', 'Cloudflare Workers & D1'],
            outcome:
              'Suite of native desktop utilities including the open-source quest-lock-gate repository.',
            caseStudySlug: 'desktop-ai-apps',
            repoUrl: 'https://github.com/tomas-kansky/quest-lock-gate',
            repoLabel: 'Repo: quest-lock-gate',
          },
          {
            id: 'ci-retrospective',
            name: 'CI-Retrospective',
            badge: 'Open-Source Web App',
            role: 'Author & Developer',
            period: '2026',
            problem:
              'Engineering teams need a lightweight, friction-free tool for running sprint retrospectives.',
            stack: ['TypeScript', 'React', 'GitHub'],
            outcome: 'Public repository built for fast team feedback sessions.',
            repoUrl: 'https://github.com/tomas-kansky/CI-Retrospective',
            repoLabel: 'Repo: CI-Retrospective',
          },
        ],
        [
          {
            id: 'angrygains',
            name: 'AngryGains.cz',
            badge: 'E-commerce & Own Brand',
            role: 'Co-founder & Managing Director (Advanthon s.r.o.)',
            period: '2023 – present',
            problem:
              'Launching a clean sports nutrition D2C brand end-to-end — from formulas and food regulations to automated fulfillment.',
            stack: ['Shoptet', 'Order Automation', 'Product Management', 'Performance Marketing'],
            outcome:
              'Live storefront angrygains.cz grounding my engineering decisions in real unit economics and operations.',
            caseStudySlug: 'angrygains',
            liveUrl: 'https://www.angrygains.cz',
            liveLabel: 'angrygains.cz',
          },
          {
            id: 'czechitas',
            name: 'Czechitas',
            outline: true,
            badge: 'IT Coach & Mentoring',
            role: 'IT Coach / Mentor',
            period: '01/2026 – present',
            problem:
              'Helping career-switchers entering IT grasp practical software engineering habits, problem decomposition, and readable code.',
            stack: ['Java', 'C#', 'SQL', 'Salesforce', 'AI Tools'],
            outcome:
              'Ongoing technical coaching and workshops in Brno focused on real-world engineering workflows.',
            profileAnchor: 'experience',
          },
          {
            id: 'drift-rally',
            name: 'Drift Rally 3D',
            badge: '3D Physics · Subdomain',
            role: 'Author & Developer',
            period: '2026',
            problem:
              'Exploring real-time 3D vehicle physics (AWD suspension, handbrake drift, jumps) directly in the browser on an isolated subdomain.',
            stack: ['Three.js', 'cannon-es', 'React', 'TypeScript', 'Cloudflare Workers'],
            outcome:
              'Interactive rally.tomas-kansky.cz time-attack game across 8 gates with local records and Playground embed.',
            liveUrl: 'https://rally.tomas-kansky.cz',
            liveLabel: 'rally.tomas-kansky.cz',
            repoUrl: 'https://github.com/tomas-kansky/tomas-kansky-websites-drift-rally',
            repoLabel: 'GitHub',
          },
          {
            id: 'cz-wordle',
            name: 'CZ Wordle',
            outline: true,
            badge: 'Word Game · Subdomain',
            role: 'Author & Developer',
            period: '2026',
            problem:
              'Building a snappy 4-letter Czech word game with full diacritics as an isolated modular app.',
            stack: ['Cloudflare Workers', 'React', 'TypeScript', 'localStorage'],
            outcome:
              'Live wordle.tomas-kansky.cz app with daily challenge, free play, and local stats.',
            liveUrl: 'https://wordle.tomas-kansky.cz',
            liveLabel: 'wordle.tomas-kansky.cz',
            repoUrl: 'https://github.com/tomas-kansky/cz-wordle',
            repoLabel: 'GitHub',
          },
        ],
      ],
      modalLabels: {
        role: 'Role',
        period: 'Period',
        problem: 'Problem / Context',
        stack: 'Tech Stack',
        outcome: 'Outcome',
        openCaseStudy: 'Full case study',
        openProfile: 'View in profile',
        openLive: 'Open live site',
        openRepo: 'GitHub',
        inquire: 'Inquire about similar work',
        close: 'Close',
      },
    },
    contact: {
      prompt: 'have a project, integration, or idea?',
      email: 'info@tomas-kansky.cz',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      briefToggleOpen: 'Quick brief (30 s)',
      briefToggleClose: 'Hide quick brief',
      availability: 'Independent · ID 22202749 · Brno / Prague / Remote EU · replies within 24h on business days',
      formNameLabel: 'Name / company',
      formNamePlaceholder: 'Jane Doe, Acme Ltd.',
      formTopicLabel: 'Topic',
      formTopics: ['Salesforce / CPQ', 'AI & Automation', 'Web / MVP', 'Consulting / Mentoring'],
      formMessageLabel: 'Project outline',
      formMessagePlaceholder: 'Briefly describe the goal, context, and target timeline...',
      formSubmit: 'Open drafted email',
      formCopy: 'Copy brief',
      formCopied: 'Brief copied',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tomas-kansky/', external: true },
        { label: 'GitHub', href: 'https://github.com/tomas-kansky', external: true },
        { label: 'Full Profile & CV', href: '/en/profile', route: 'profile' },
        { label: 'Services', href: '/en/services', route: 'services' },
        { label: 'Blog', href: '/en/blog', route: 'blog' },
      ],
      copyright: '© 2026 Tomáš Kanský · ID 22202749',
      billingToggle: 'Billing details',
      billingDetail: 'Sole proprietor registered in Czechia · U Mlýnka 1072/6a, 664 91 Oslavany',
    },
  },
};
