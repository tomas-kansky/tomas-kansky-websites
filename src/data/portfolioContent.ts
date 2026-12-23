import type { Language, PortfolioContent } from '../types/portfolio';

export const PORTFOLIO_CONTENT: Record<Language, PortfolioContent> = {
  cs: {
    meta: {
      title: 'Tomáš Kanský | Senior Salesforce Developer & AI Systems Architect',
      description:
        'Tomáš Kanský – Senior Salesforce Developer, AI Systems Architect a nezávislý IT kontraktor (OSVČ, IČO 22202749). Propojuji robustní enterprise systémy s autonomní AI a praktickou automatizací.',
    },
    a11y: {
      skipToContent: 'Přejít na hlavní obsah',
      openMenu: 'Otevřít navigaci',
      closeMenu: 'Zavřít navigaci',
      switchLanguage: 'Přepnout jazyk',
      closeModal: 'Zavřít detail projektu',
    },
    nav: {
      brand: 'Tomáš Kanský',
      brandMeta: 'OSVČ · IČO 22202749',
      links: [
        { id: 'about', label: 'O mně' },
        { id: 'projects', label: 'Projekty' },
        { id: 'playground', label: 'Playground' },
        { id: 'tech-stack', label: 'Tech Stack' },
        { id: 'experience', label: 'Zkušenosti' },
      ],
      cta: 'Kontaktovat',
    },
    hero: {
      eyebrow: 'Tomáš Kanský · IČO 22202749 · OSVČ',
      badge: 'Senior Salesforce Developer & AI Systems Architect',
      headline:
        'Propojuji robustní enterprise systémy s autonomní AI a praktickou automatizací.',
      subheadline:
        'Jsem Tomáš Kanský. Navrhuji a vyvíjím škálovatelná řešení na platformě Salesforce, stavím multi-agentní AI workflow a měním složité firemní procesy v čistý, udržitelný kód.',
      primaryCta: 'Spojme se',
      secondaryCta: 'Vybrané projekty',
      canvasHint: 'Klikni pro kinetickou vlnu',
      quickLinksLabel: 'Přímé kanály',
    },
    about: {
      eyebrow: '01 — O mně',
      title: 'Inženýrský přístup s byznysovým přesahem',
      paragraphs: [
        'Mám za sebou více než 5 let vývoje v ekosystému Salesforce a enterprise integrací – od nadnárodních technologických korporací až po klíčové bankovní systémy. Nezaměřuji se jen na samotný kód, ale na to, jak technologie reálně šetří čas, eliminují manuální chyby a přinášejí měřitelnou hodnotu.',
        'Kromě enterprise architektury se intenzivně věnuji návrhu AI agentů, lokálním i cloudovým LLM pipeline a automatizaci firemních procesů. Díky kombinaci softwarového vývoje a ekonomicko-manažerského vzdělání dokážu mluvit jak řečí byznysu, tak hluboké systémové architektury.',
      ],
      factsTitle: 'Základní profil',
      facts: [
        { label: 'Praxe', value: '5+ let (Salesforce & Enterprise)' },
        { label: 'Certifikace', value: 'Salesforce Certified Agentforce Specialist' },
        { label: 'Právní forma', value: 'OSVČ · IČO 22202749' },
        { label: 'Působiště', value: 'Oslavany / Brno · Remote & Praha' },
      ],
      pillars: [
        {
          number: '01',
          title: 'Enterprise Salesforce & CRM',
          description:
            'Architektura, Apex, LWC, CPQ, Omni-Channel a kritické integrace v bankovním a tech sektoru.',
          tags: ['Apex & LWC', 'Service & Sales Cloud', 'CPQ & Omni-Channel'],
        },
        {
          number: '02',
          title: 'Agentic AI & Automatizace',
          description:
            'Návrh autonomních AI workflow, MCP integrací a nástrojů, které nahrazují repetitivní operativu.',
          tags: ['Agentforce & LLM', 'MCP Servers', 'Process Automation'],
        },
        {
          number: '03',
          title: 'Byznys & Produkt',
          description:
            'Zkušenosti s vedením vlastní firmy, e-commerce a vývojem klientských webů od návrhu po produkční nasazení.',
          tags: ['Produktové řízení', 'E-commerce', 'End-to-End Delivery'],
        },
      ],
    },
    projects: {
      eyebrow: '02 — Vybrané projekty',
      title: 'Projekty z enterprise praxe i vlastní laboratoře',
      subtitle:
        'Výběr systémů a produktů, které pokrývají bankovní CRM integrace, agentní AI infrastrukturu, daňovou automatizaci i vlastní e-commerce.',
      filters: [
        { key: 'all', label: 'Vše' },
        { key: 'enterprise', label: 'Enterprise & Salesforce' },
        { key: 'ai', label: 'AI & Automatizace' },
        { key: 'web', label: 'Web & E-commerce' },
      ],
      architecturalLabel: 'Architektonický highlight',
      detailButtonLabel: 'Detail projektu',
      modalLabels: {
        role: 'Role',
        challenge: 'Kontext a problém',
        architecture: 'Architektura a řešení',
        outcomes: 'Klíčové přínosy',
        techStack: 'Použité technologie',
        close: 'Zavřít',
      },
      items: [
        {
          id: 'enterprise-telephony-crm',
          index: '01',
          category: 'enterprise',
          categoryLabel: 'Enterprise & Salesforce',
          title: 'Enterprise Telephony & CRM Integration (Bankovní sektor)',
          role: 'Senior Salesforce Developer (Kontraktor – Česká spořitelna)',
          description:
            'Vedení implementace nové generace telefonního systému přímo do prostředí bankovního CRM. Zajištění plynulého odbavování klientských požadavků v reálném čase, správa uživatelských rolí a robustní napojení na interní mikroslužby.',
          architecturalHighlight:
            'Real-time propojení Service Cloud, Apache Kafka a MS Teams SDK při zachování přísné správy oprávnění a auditovatelnosti.',
          techStack: [
            'Salesforce Service Cloud',
            'Apex',
            'LWC',
            'Apache Kafka',
            'MS Teams SDK',
            'GitHub Actions',
          ],
          detail: {
            challenge:
              'Náhrada a modernizace telefonní vrstvy v kritickém bankovním CRM tak, aby operátoři měli v reálném čase kontext klienta bez zpomalení obsluhy.',
            architecture:
              'Návrh a implementace integrace mezi Salesforce Service Cloud (Apex, LWC) a interními bankovními mikroslužbami přes Apache Kafka a MS Teams SDK s řízeným CI/CD nasazením.',
            outcomes: [
              'Plynulé odbavování klientských hovorů přímo v rozhraní bankovního CRM',
              'Konzistentní správa uživatelských rolí a bezpečný přístup k datům v reálném čase',
              'Automatizovaný delivery pipeline pomocí GitHub Actions',
            ],
          },
        },
        {
          id: 'agentic-design-framework',
          index: '02',
          category: 'ai',
          categoryLabel: 'AI & Automatizace',
          title: 'Agentic Design Framework',
          role: 'Autor & Architekt (Open-Source)',
          description:
            'Centralizovaný framework pro standardizaci práce s AI coding agenty napříč více repozitáři. Řeší sdílená architektonická pravidla, znovupoužitelné skills, kontextovou paměť a automatizované logování průběhu vývoje.',
          architecturalHighlight:
            'Zero-Footprint Git integrace bez submodulů: jeden Single Source of Truth pro pravidla, skills a auditovatelné work logy.',
          techStack: [
            'AI Agents',
            'MCP (Model Context Protocol)',
            'Markdown Architecture',
            'GitHub',
          ],
          detail: {
            challenge:
              'Udržet konzistentní kvalitu kódu, bezpečnostní standardy a trasovatelnost práce při používání AI coding agentů napříč mnoha projekty současně.',
            architecture:
              'Modulární repozitář pravidel (rules), znovupoužitelných dovedností (skills), šablon a automatizačních skriptů, ke kterým agenti přistupují napřímo přes Git CLI.',
            outcomes: [
              'Jednotné standardy pro Conventional Commits, bezpečnost (zero secrets in VCS) a kvalitu kódu',
              'Standardizovaný systém denních Work Logů pro auditovatelnost vývoje',
              'Okamžité napojení nových projektů bez znečištění repozitáře duplicitními soubory',
            ],
            externalLink: {
              label: 'Zobrazit na GitHubu',
              url: 'https://github.com/tomas-kansky/agentic-design-framework',
            },
          },
        },
        {
          id: 'dph-pipeline',
          index: '03',
          category: 'ai',
          categoryLabel: 'AI & Automatizace',
          title: 'Automatizace účetních a daňových reportů (DPH Pipeline)',
          role: 'Architekt & Vývojář',
          description:
            'End-to-end systém pro automatizované zpracování faktur a generování podkladů pro měsíční přiznání k DPH a Kontrolní hlášení. Využívá strukturovanou extrakci dat pomocí LLM bez nutnosti ručního přepisování dokladů.',
          architecturalHighlight:
            'Deterministická validační vrstva nad strukturovaným výstupem Gemini API zaručující přesnost daňových podkladů.',
          techStack: [
            'Google Apps Script',
            'Gemini API',
            'JSON/XML Parsing',
            'Automated Validation',
          ],
          detail: {
            challenge:
              'Eliminovat časově náročné a chybové ruční přepisování přijatých i vydaných faktur při přípravě měsíčních podkladů pro DPH a Kontrolní hlášení.',
            architecture:
              'Automatizovaná pipeline v Google Apps Scriptu napojená na Gemini API pro strukturovanou extrakci účetních položek do JSON/XML formátu s následnou křížovou validací.',
            outcomes: [
              'Automatizované generování podkladů pro přiznání k DPH a Kontrolní hlášení',
              'Výrazné snížení manuální chybovosti díky kontrolním pravidlům nad výstupem LLM',
              'Bezproblémové začlenění do běžného firemního Google Workspace workflow',
            ],
          },
        },
        {
          id: 'angrygains-ecommerce',
          index: '04',
          category: 'web',
          categoryLabel: 'Web & E-commerce',
          title: 'AngryGains – E-commerce & Vlastní značka sportovní výživy',
          role: 'Spoluzakladatel & Jednatel (Advanthon s.r.o.)',
          description:
            'Vybudování vlastní značky čisté sportovní výživy a e-shopu od produktových receptur přes legislativu a dodavatelský řetězec až po technickou správu, automatizaci objednávek a výkonnostní marketing.',
          architecturalHighlight:
            'Komplexní propojení produktového vývoje, e-commerce provozu a automatizace expedičních a skladových toků.',
          techStack: [
            'E-commerce',
            'Shoptet',
            'Process Automation',
            'Product Management',
          ],
          detail: {
            challenge:
              'Uvést na trh vlastní značku čisté sportovní výživy a vybudovat škálovatelný D2C prodejní kanál s minimální provozní režií.',
            architecture:
              'Platforma na Shoptetu propojená s automatizovanými procesy pro zpracování objednávek, logistiku, ekonomiku a výkonnostní kampaně pod hlavičkou Advanthon s.r.o.',
            outcomes: [
              'Kompletní uvedení vlastní produktové řady včetně legislativy a dodavatelů',
              'Automatizovaný tok objednávek minimalizující rutinní operativu',
              'Praktická byznysová zkušenost přenášená přímo do návrhu B2B softwaru',
            ],
          },
        },
        {
          id: 'desktop-ai-education-apps',
          index: '05',
          category: 'ai',
          categoryLabel: 'AI & Automatizace',
          title: 'Interaktivní Desktopové AI & Vzdělávací Aplikace',
          role: 'Full-Stack Developer',
          description:
            'Sada nativních desktopových aplikací – od multimodální AI aplikace simulující živý videohovor v reálném čase až po interaktivní vzdělávací systém s cloudovou správou úloh a lokálním zámkem obrazovky.',
          architecturalHighlight:
            'Kombinace lehkého nativního desktopu (Tauri v2 + Rust), real-time Gemini Multimodal Live API a edge backendu na Cloudflare Workers & D1.',
          techStack: [
            'Tauri v2',
            'Rust',
            'React',
            'Gemini Multimodal Live API',
            'Cloudflare Workers & D1',
            'Python',
          ],
          detail: {
            challenge:
              'Vytvořit rychlé nativní desktopové nástroje pro obousměrnou multimodální AI komunikaci v reálném čase a pro řízené vzdělávací prostředí s centrální správou úloh.',
            architecture:
              'Frontend v Reactu zabalený v Tauri v2 (Rust) komunikující buď s nízkolatenčním Gemini Multimodal Live API, nebo s distribuovanou správou úloh na Cloudflare Workers a D1 databázi.',
            outcomes: [
              'Simulace plynulého živého videohovoru s multimodálním AI modelem v reálném čase',
              'Spolehlivý lokální zámek obrazovky propojený s cloudovou správou vzdělávacích úloh',
              'Minimální paměťová náročnost a nativní výkon na desktopu díky Rust jádru',
            ],
          },
        },
        {
          id: 'zdrave-packy-web',
          index: '06',
          category: 'web',
          categoryLabel: 'Web & E-commerce',
          title: 'Zdravé Packy – Klientský web & SEO optimalizace',
          role: 'Web Developer & Konzultant',
          description:
            'Návrh, vývoj a nasazení moderní webové prezentace pro specializovanou veterinární fyzioterapii. Důraz na rychlost načítání, přehlednou strukturu služeb, lokální SEO a indexaci.',
          architecturalHighlight:
            'Čistá React + TypeScript architektura s optimalizovanými Core Web Vitals, sémantickým HTML a technickým SEO.',
          techStack: [
            'React',
            'TypeScript',
            'Technical SEO',
            'Google Search Console',
          ],
          detail: {
            challenge:
              'Vytvořit důvěryhodnou, rychle načítanou digitální prezentaci pro specializovanou veterinární praxi, která klientům přehledně představí služby a přivede organickou návštěvnost.',
            architecture:
              'Typově bezpečná aplikace v Reactu a TypeScriptu s důrazem na sémantickou strukturu obsahu, výkonnostní optimalizaci a přesné nastavení indexace v Google Search Console.',
            outcomes: [
              'Vysoká rychlost načítání a responzivní zobrazení na mobilních zařízeních',
              'Přehledná informační architektura pro konverzi lokálních zákazníků',
              'Kompletní technické SEO a ověřená indexace ve vyhledávačích',
            ],
          },
        },
      ],
    },
    playground: {
      eyebrow: 'Playground · Živé ukázky',
      title: 'Interaktivní ukázky naživo',
      subtitle:
        'Vybrané experimenty a menší produkty nasazené na vlastních subdoménách – prostor, kde si můžete moje inženýrské řemeslo rovnou vyzkoušet v prohlížeči.',
      items: [
        {
          id: 'cz-wordle',
          index: '01',
          subdomain: 'wordle.tomas-kansky.cz',
          url: 'https://wordle.tomas-kansky.cz',
          statusLabel: 'Živá ukázka',
          title: 'CZ Wordle — Česká slovní hra s plnou diakritikou',
          description:
            'Česká varianta hry Wordle zaměřená na 4písmenná slova, kde se háčky a čárky hádají i vyhodnocují jako samostatné znaky. Nabízí denní výzvu, volný režim, vlastní 41znakou českou klávesnici i offline perzistenci statistik.',
          craftLabel: 'Technologie & řemeslo',
          craftSummary:
            'Přísný TypeScript a čistá separace herního enginu od UI, dvoufázové vyhodnocování duplicitních znaků nad Unicode NFC, reprodukovatelná datová pipeline na čištění slovníku, 26 unit testů (Vitest), AI-ready kontrakt pro budoucí nápovědy a edge nasazení přes Cloudflare Workers.',
          techStack: [
            'React 19',
            'TypeScript (strict)',
            'Tailwind CSS v4',
            'Vitest',
            'Unicode NFC',
            'Cloudflare Workers',
          ],
          ctaLabel: 'Spustit živou ukázku',
        },
      ],
    },
    techStack: {
      eyebrow: '03 — Technologie a domény',
      title: 'Technologický stack bez zbytečných kudrlinek',
      subtitle:
        'Nástroje a platformy, se kterými denně navrhuji produkční enterprise systémy, AI agenty a moderní webové i cloudové aplikace.',
      domains: [
        {
          key: 'salesforce',
          title: 'Salesforce Ecosystem',
          subtitle: 'Enterprise CRM architektura, vývoj na míru a AI na platformě Salesforce',
          items: [
            'Apex',
            'Lightning Web Components (LWC)',
            'SOQL',
            'Sales & Service Cloud',
            'Salesforce CPQ',
            'Agentforce',
            'Data Cloud',
            'Omni-Channel',
            'Copado',
          ],
        },
        {
          key: 'ai',
          title: 'AI & Automation',
          subtitle: 'Multi-agentní systémy, orchestrace LLM a automatizace procesů',
          items: [
            'Agentic Workflows',
            'Gemini API',
            'LLM Orchestration',
            'MCP Servers',
            'Ollama (Local LLMs)',
            'Google Apps Script',
            'AutoHotkey',
          ],
        },
        {
          key: 'backend',
          title: 'Backend, Web & Cloud',
          subtitle: 'Full-stack vývoj, edge infrastruktura a event-driven integrace',
          items: [
            'Java (Spring Boot)',
            'C#',
            'TypeScript',
            'React',
            'SQL (PostgreSQL)',
            'Cloudflare Workers & D1',
            'Vercel',
            'REST/Kafka Integrations',
          ],
        },
        {
          key: 'devops',
          title: 'DevOps & Tools',
          subtitle: 'Verzování, automatizované nasazování a vývojářské prostředí',
          items: [
            'Git',
            'GitHub Actions',
            'Docker',
            'Linux (Ubuntu)',
            'CI/CD Pipelines',
            'VS Code',
          ],
        },
      ],
    },
    timeline: {
      eyebrow: '04 — Zkušenosti a vzdělání',
      title: 'Profesní dráha a akademické zázemí',
      subtitle:
        'Propojení hluboké praxe z enterprise korporací a bankovního sektoru s nezávislým kontraktorstvím, podnikáním a duálním vzděláním.',
      experienceHeading: 'Kariérní milníky',
      educationHeading: 'Vzdělání & Certifikace',
      currentBadge: 'Současnost',
      degreeBadge: 'Bc. studium',
      certificationBadge: 'Certifikace',
      experiences: [
        {
          period: '2026 – současnost',
          role: 'Senior Salesforce Developer',
          organization: 'Kontraktor (OSVČ) – Česká spořitelna via Team8',
          description:
            'Vývoj a architektura bankovního CRM, integrace telefonie, AI agentní workflow a CI/CD automatizace.',
          isCurrent: true,
          highlights: [
            'Architektura telefonních a mikroslužbových integrací (Kafka, MS Teams SDK)',
            'Agentní AI workflow a moderní CI/CD procesy nad bankovním Salesforce',
          ],
        },
        {
          period: '2023 – současnost',
          role: 'Jednatel & Spoluzakladatel',
          organization: 'Advanthon s.r.o.',
          description:
            'Spoluzaložení společnosti, provoz vlastní značky sportovní výživy AngryGains.cz a realizace vybraných projektů.',
          isCurrent: true,
          highlights: [
            'Kompletní řízení e-commerce značky AngryGains od receptury po automatizaci objednávek',
            'Strategický rozvoj projektů a byznysový přesah do produktového vývoje',
          ],
        },
        {
          period: 'Předchozí praxe',
          role: 'Salesforce Developer & IT Engineer',
          organization: 'Keysight Technologies / ESI Group / CGI',
          description:
            'Více než 5 let vývoje globálních CRM a CPQ systémů (Salesforce CPQ, Conga, Logik.io) v mezinárodních týmech.',
          highlights: [
            'Implementace komplexních Quote-to-Cash a CPQ procesů pro globální enterprise klienty',
            'Spolupráce v mezinárodních inženýrských týmech v anglickém jazyce',
          ],
        },
      ],
      education: [
        {
          institution: 'Unicorn University',
          program: 'Softwarový vývoj (Bc. studium)',
          type: 'degree',
        },
        {
          institution: 'Unicorn University',
          program: 'Management obchodu (Bc. studium)',
          type: 'degree',
        },
        {
          institution: 'Salesforce',
          program: 'Salesforce Certified Agentforce Specialist',
          type: 'certification',
        },
      ],
    },
    contact: {
      eyebrow: '05 — Kontakt',
      headline: 'Máte zajímavý projekt nebo hledáte posilu do týmu?',
      subtext:
        'Rád proberu možnosti B2B spolupráce v oblasti Salesforce architektury, AI automatizace nebo vývoje na míru.',
      primaryEmailCta: 'Napsat e-mail',
      copyEmailLabel: 'Kopírovat e-mail',
      copiedEmailLabel: 'E-mail zkopírován',
      directChannelsTitle: 'Přímé kanály',
      billingCardTitle: 'Fakturační údaje (OSVČ)',
      billingName: 'Tomáš Kanský',
      billingLegalForm: 'Fyzická osoba podnikající dle živnostenského zákona',
      billingIcoLabel: 'IČO',
      billingIcoValue: '22202749',
      billingAddressLabel: 'Sídlo',
      billingAddressValue: 'U Mlýnka 1072/6a, 664 91 Oslavany',
      billingBaseLabel: 'Režim spolupráce',
      billingBaseValue: 'B2B kontraktor · Remote / ČR / EU',
      email: 'info@tomas-kansky.cz',
      githubDisplay: 'github.com/tomas-kansky',
      githubUrl: 'https://github.com/tomas-kansky',
      linkedinDisplay: 'linkedin.com/in/tomas-kansky',
      linkedinUrl: 'https://www.linkedin.com/in/tomas-kansky/',
      footerCopyright:
        '© 2026 Tomáš Kanský · IČO: 22202749 · Fyzická osoba zapsaná v živnostenském rejstříku',
      footerTagline: 'Enterprise Salesforce & Agentic AI Architecture',
    },
  },
  en: {
    meta: {
      title: 'Tomáš Kanský | Senior Salesforce Developer & AI Systems Architect',
      description:
        'Tomáš Kanský – Senior Salesforce Developer, AI Systems Architect, and Independent IT Contractor (ID 22202749, Czech Republic). Bridging enterprise CRM with autonomous AI and pragmatic automation.',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchLanguage: 'Switch language',
      closeModal: 'Close project details',
    },
    nav: {
      brand: 'Tomáš Kanský',
      brandMeta: 'Independent Contractor · ID 22202749',
      links: [
        { id: 'about', label: 'About' },
        { id: 'projects', label: 'Projects' },
        { id: 'playground', label: 'Playground' },
        { id: 'tech-stack', label: 'Tech Stack' },
        { id: 'experience', label: 'Experience' },
      ],
      cta: 'Get in Touch',
    },
    hero: {
      eyebrow: 'Tomáš Kanský · Business ID 22202749 · Independent Contractor',
      badge: 'Senior Salesforce Developer & AI Systems Architect',
      headline:
        'Bridging robust enterprise systems with autonomous AI and pragmatic automation.',
      subheadline:
        "I'm Tomáš Kanský. I architect and engineer scalable solutions on the Salesforce platform, build multi-agent AI workflows, and turn complex business processes into clean, maintainable code.",
      primaryCta: "Let's Connect",
      secondaryCta: 'Selected Projects',
      canvasHint: 'Click for kinetic wave',
      quickLinksLabel: 'Direct channels',
    },
    about: {
      eyebrow: '01 — About',
      title: 'Engineering rigor with business acumen',
      paragraphs: [
        'I bring over 5 years of hands-on engineering experience across the Salesforce ecosystem and enterprise integrations — from multinational technology corporations to mission-critical banking systems. My focus goes beyond writing code: I design solutions that genuinely save time, eliminate manual errors, and deliver measurable business value.',
        'Alongside enterprise CRM architecture, I focus heavily on designing AI agents, local and cloud LLM pipelines, and end-to-end business process automation. Combining formal backgrounds in both software development and business management allows me to bridge executive strategy and deep system architecture.',
      ],
      factsTitle: 'Contractor Snapshot',
      facts: [
        { label: 'Experience', value: '5+ years (Salesforce & Enterprise)' },
        { label: 'Certification', value: 'Salesforce Certified Agentforce Specialist' },
        { label: 'Legal Status', value: 'Independent Contractor · ID 22202749' },
        { label: 'Location', value: 'Brno Region / Prague · Remote (EU)' },
      ],
      pillars: [
        {
          number: '01',
          title: 'Enterprise Salesforce & CRM',
          description:
            'System architecture, Apex, LWC, CPQ, Omni-Channel, and mission-critical integrations across banking and global tech.',
          tags: ['Apex & LWC', 'Service & Sales Cloud', 'CPQ & Omni-Channel'],
        },
        {
          number: '02',
          title: 'Agentic AI & Automation',
          description:
            'Designing autonomous AI workflows, MCP integrations, and internal tooling that replace repetitive operational overhead.',
          tags: ['Agentforce & LLM', 'MCP Servers', 'Process Automation'],
        },
        {
          number: '03',
          title: 'Business & Product',
          description:
            'Hands-on leadership running a registered venture, scaling an e-commerce brand, and shipping client web systems end-to-end.',
          tags: ['Product Ownership', 'E-commerce', 'End-to-End Delivery'],
        },
      ],
    },
    projects: {
      eyebrow: '02 — Selected Projects',
      title: 'Systems shipped across enterprise & independent R&D',
      subtitle:
        'A curated selection spanning banking CRM telephony integrations, agentic AI infrastructure, automated tax pipelines, and full-stack products.',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'enterprise', label: 'Enterprise & Salesforce' },
        { key: 'ai', label: 'AI & Automation' },
        { key: 'web', label: 'Web & E-commerce' },
      ],
      architecturalLabel: 'Architectural Highlight',
      detailButtonLabel: 'Project Details',
      modalLabels: {
        role: 'Role',
        challenge: 'Context & Challenge',
        architecture: 'Architecture & Solution',
        outcomes: 'Key Outcomes',
        techStack: 'Tech Stack',
        close: 'Close',
      },
      items: [
        {
          id: 'enterprise-telephony-crm',
          index: '01',
          category: 'enterprise',
          categoryLabel: 'Enterprise & Salesforce',
          title: 'Enterprise Telephony & CRM Integration (Banking Sector)',
          role: 'Senior Salesforce Developer (Contractor – Česká spořitelna)',
          description:
            'Leading the implementation of a next-generation telephony system directly inside the bank’s core CRM. Delivering seamless real-time customer handling, granular role management, and resilient integration with internal microservices.',
          architecturalHighlight:
            'Real-time orchestration across Service Cloud, Apache Kafka, and MS Teams SDK with strict role governance and auditability.',
          techStack: [
            'Salesforce Service Cloud',
            'Apex',
            'LWC',
            'Apache Kafka',
            'MS Teams SDK',
            'GitHub Actions',
          ],
          detail: {
            challenge:
              'Modernizing the telephony layer inside a mission-critical banking CRM so customer support agents get instant client context without latency or workflow friction.',
            architecture:
              'Designed and implemented the integration bridging Salesforce Service Cloud (Apex, LWC) with internal banking microservices over Apache Kafka and the MS Teams SDK, backed by automated CI/CD.',
            outcomes: [
              'Real-time inbound and outbound call handling embedded directly inside the banking CRM',
              'Consistent role-based access control and resilient event synchronization',
              'Automated deployment pipelines via GitHub Actions',
            ],
          },
        },
        {
          id: 'agentic-design-framework',
          index: '02',
          category: 'ai',
          categoryLabel: 'AI & Automation',
          title: 'Agentic Design Framework',
          role: 'Author & Architect (Open-Source)',
          description:
            'A centralized framework standardizing how AI coding agents operate across multiple repositories. Provides shared architectural rules, reusable skills, contextual memory, and automated development work logging.',
          architecturalHighlight:
            'Zero-Footprint Git integration with no submodules: a single source of truth for agent rules, reusable skills, and auditable work logs.',
          techStack: [
            'AI Agents',
            'MCP (Model Context Protocol)',
            'Markdown Architecture',
            'GitHub',
          ],
          detail: {
            challenge:
              'Enforcing consistent engineering standards, security hygiene, and work traceability when orchestrating AI coding agents across multiple independent repositories.',
            architecture:
              'A modular central repository of engineering rules, reusable skills, project templates, and automation scripts consumed directly by AI agents via Git CLI.',
            outcomes: [
              'Unified enforcement of Conventional Commits, code quality standards, and zero-secrets-in-VCS rules',
              'Structured daily Work Logs tying engineering time to concrete commits and files',
              'Zero-Footprint project onboarding without polluting target repos with submodule overhead',
            ],
            externalLink: {
              label: 'View on GitHub',
              url: 'https://github.com/tomas-kansky/agentic-design-framework',
            },
          },
        },
        {
          id: 'dph-pipeline',
          index: '03',
          category: 'ai',
          categoryLabel: 'AI & Automation',
          title: 'Accounting & Tax Reporting Automation (VAT Pipeline)',
          role: 'Architect & Developer',
          description:
            'End-to-end pipeline automating invoice ingestion and generating structured inputs for monthly Czech VAT returns and Control Statements. Leverages structured LLM extraction to eliminate manual document entry.',
          architecturalHighlight:
            'Deterministic validation layer over structured Gemini API extraction ensuring tax-ready data integrity.',
          techStack: [
            'Google Apps Script',
            'Gemini API',
            'JSON/XML Parsing',
            'Automated Validation',
          ],
          detail: {
            challenge:
              'Eliminate tedious, error-prone manual transcription of incoming and outgoing invoices when preparing monthly VAT and Control Statement filings.',
            architecture:
              'Automated pipeline built in Google Apps Script integrated with the Gemini API for structured invoice extraction into JSON/XML schemas, followed by programmatic cross-validation.',
            outcomes: [
              'Automated generation of structured datasets for monthly VAT and Control Statement reporting',
              'Significant reduction in manual entry errors via deterministic validation rules',
              'Seamless integration into existing Google Workspace accounting workflows',
            ],
          },
        },
        {
          id: 'angrygains-ecommerce',
          index: '04',
          category: 'web',
          categoryLabel: 'Web & E-commerce',
          title: 'AngryGains – E-commerce & Sports Nutrition Brand',
          role: 'Co-founder & Managing Director (Advanthon s.r.o.)',
          description:
            'Built a proprietary clean sports nutrition brand and online storefront from the ground up — spanning product formulation, regulatory compliance, supply chain, technical administration, order automation, and performance marketing.',
          architecturalHighlight:
            'End-to-end alignment of product development, e-commerce operations, and automated fulfillment workflows.',
          techStack: [
            'E-commerce',
            'Shoptet',
            'Process Automation',
            'Product Management',
          ],
          detail: {
            challenge:
              'Launch an independent clean sports nutrition brand and scale a direct-to-consumer storefront while keeping operational overhead lean.',
            architecture:
              'Shoptet-powered storefront integrated with automated order processing, inventory/fulfillment routines, and performance marketing operations under Advanthon s.r.o.',
            outcomes: [
              'Full go-to-market execution from formulation and compliance to supplier management',
              'Automated order lifecycle reducing repetitive manual fulfillment work',
              'First-hand business ownership informing pragmatic B2B software architecture',
            ],
          },
        },
        {
          id: 'desktop-ai-education-apps',
          index: '05',
          category: 'ai',
          categoryLabel: 'AI & Automation',
          title: 'Interactive Desktop AI & Educational Applications',
          role: 'Full-Stack Developer',
          description:
            'A suite of native desktop applications — ranging from a multimodal AI app simulating real-time live video calls to an interactive educational system with cloud task orchestration and local screen-locking.',
          architecturalHighlight:
            'Lightweight native desktop shell (Tauri v2 + Rust) paired with real-time Gemini Multimodal Live API and edge-backed Cloudflare Workers & D1.',
          techStack: [
            'Tauri v2',
            'Rust',
            'React',
            'Gemini Multimodal Live API',
            'Cloudflare Workers & D1',
            'Python',
          ],
          detail: {
            challenge:
              'Deliver responsive native desktop experiences for low-latency bidirectional multimodal AI interactions and a controlled educational study environment backed by cloud task management.',
            architecture:
              'React frontends packaged in Tauri v2 (Rust) communicating with real-time Gemini Multimodal Live API streams and edge APIs running on Cloudflare Workers with D1 storage.',
            outcomes: [
              'Real-time bidirectional video-call simulation powered by multimodal Gemini streams',
              'Reliable local desktop screen-lock synced with cloud-managed learning tasks',
              'Small binary footprint and native desktop responsiveness via Rust core',
            ],
          },
        },
        {
          id: 'zdrave-packy-web',
          index: '06',
          category: 'web',
          categoryLabel: 'Web & E-commerce',
          title: 'Zdravé Packy – Client Web & Technical SEO',
          role: 'Web Developer & Consultant',
          description:
            'Design, engineering, and deployment of a modern web presence for a specialized veterinary physiotherapy practice. Built with strong emphasis on load performance, clear service structure, local SEO, and search indexing.',
          architecturalHighlight:
            'Clean React + TypeScript architecture tuned for Core Web Vitals, semantic HTML5, and technical SEO.',
          techStack: [
            'React',
            'TypeScript',
            'Technical SEO',
            'Google Search Console',
          ],
          detail: {
            challenge:
              'Create a trustworthy, fast-loading digital storefront for a specialized veterinary physiotherapy clinic that clearly communicates treatments and drives local organic discovery.',
            architecture:
              'Type-safe React and TypeScript web application structured with semantic HTML5, responsive mobile-first layouts, and Google Search Console indexing verification.',
            outcomes: [
              'Fast page loads and crisp mobile responsiveness for pet owners on the go',
              'Clear service taxonomy tailored for local client conversion',
              'Complete technical SEO setup and verified search engine indexing',
            ],
          },
        },
      ],
    },
    playground: {
      eyebrow: 'Playground · Live Demos',
      title: 'Interactive live demos',
      subtitle:
        'Selected experiments and focused web apps deployed on dedicated subdomains — a live sandbox to experience my engineering craft directly in the browser.',
      items: [
        {
          id: 'cz-wordle',
          index: '01',
          subdomain: 'wordle.tomas-kansky.cz',
          url: 'https://wordle.tomas-kansky.cz',
          statusLabel: 'Live Demo',
          title: 'CZ Wordle — Czech Word Game with Full Diacritics',
          description:
            'A Czech take on Wordle focused on 4-letter words where diacritical marks are guessed and evaluated as distinct characters. Includes a daily challenge, free-play mode, a custom 41-key Czech keyboard, and persistent local statistics.',
          craftLabel: 'Tech & Craftsmanship',
          craftSummary:
            'Strict TypeScript with clean engine/UI separation, two-pass duplicate-letter evaluation over Unicode NFC, reproducible dictionary-sanitization pipeline, 26 unit tests (Vitest), AI-ready provider contracts for future hints, and edge deployment on Cloudflare Workers.',
          techStack: [
            'React 19',
            'TypeScript (strict)',
            'Tailwind CSS v4',
            'Vitest',
            'Unicode NFC',
            'Cloudflare Workers',
          ],
          ctaLabel: 'Launch Live Demo',
        },
      ],
    },
    techStack: {
      eyebrow: '03 — Technologies & Domains',
      title: 'Production-tested stack without fluff',
      subtitle:
        'Core platforms, languages, and infrastructure I use daily to deliver enterprise CRM systems, AI agents, and full-stack automation.',
      domains: [
        {
          key: 'salesforce',
          title: 'Salesforce Ecosystem',
          subtitle: 'Enterprise CRM architecture, custom platform engineering & Agentforce AI',
          items: [
            'Apex',
            'Lightning Web Components (LWC)',
            'SOQL',
            'Sales & Service Cloud',
            'Salesforce CPQ',
            'Agentforce',
            'Data Cloud',
            'Omni-Channel',
            'Copado',
          ],
        },
        {
          key: 'ai',
          title: 'AI & Automation',
          subtitle: 'Multi-agent systems, LLM orchestration & operational automation',
          items: [
            'Agentic Workflows',
            'Gemini API',
            'LLM Orchestration',
            'MCP Servers',
            'Ollama (Local LLMs)',
            'Google Apps Script',
            'AutoHotkey',
          ],
        },
        {
          key: 'backend',
          title: 'Backend, Web & Cloud',
          subtitle: 'Full-stack engineering, edge infrastructure & event-driven integrations',
          items: [
            'Java (Spring Boot)',
            'C#',
            'TypeScript',
            'React',
            'SQL (PostgreSQL)',
            'Cloudflare Workers & D1',
            'Vercel',
            'REST/Kafka Integrations',
          ],
        },
        {
          key: 'devops',
          title: 'DevOps & Tools',
          subtitle: 'Version control, automated delivery pipelines & developer tooling',
          items: [
            'Git',
            'GitHub Actions',
            'Docker',
            'Linux (Ubuntu)',
            'CI/CD Pipelines',
            'VS Code',
          ],
        },
      ],
    },
    timeline: {
      eyebrow: '04 — Experience & Education',
      title: 'Career trajectory & academic foundation',
      subtitle:
        'Combining enterprise engineering across banking and global tech teams with independent contracting, entrepreneurship, and dual degrees.',
      experienceHeading: 'Career Timeline',
      educationHeading: 'Education & Certifications',
      currentBadge: 'Present',
      degreeBadge: "Bachelor's Degree",
      certificationBadge: 'Certification',
      experiences: [
        {
          period: '2026 – Present',
          role: 'Senior Salesforce Developer',
          organization: 'Independent Contractor – Česká spořitelna via Team8',
          description:
            'Banking CRM architecture and development, enterprise telephony integration, agentic AI workflows, and CI/CD automation.',
          isCurrent: true,
          highlights: [
            'Leading telephony and internal microservice integrations (Apache Kafka, MS Teams SDK)',
            'Advancing agentic AI workflows and modern CI/CD release pipelines in banking CRM',
          ],
        },
        {
          period: '2023 – Present',
          role: 'Managing Director & Co-founder',
          organization: 'Advanthon s.r.o.',
          description:
            'Co-founder and operator of the proprietary AngryGains.cz sports nutrition e-commerce brand and selected product ventures.',
          isCurrent: true,
          highlights: [
            'Full ownership of AngryGains D2C operations, automation, and commercial strategy',
            'First-hand business and product experience applied directly to software architecture',
          ],
        },
        {
          period: 'Prior Experience',
          role: 'Salesforce Developer & IT Engineer',
          organization: 'Keysight Technologies / ESI Group / CGI',
          description:
            '5+ years building global CRM and CPQ systems (Salesforce CPQ, Conga, Logik.io) inside international engineering teams.',
          highlights: [
            'Delivered complex Quote-to-Cash and CPQ architectures for global enterprise organizations',
            'Collaborated across distributed international teams in English-first environments',
          ],
        },
      ],
      education: [
        {
          institution: 'Unicorn University',
          program: 'Software Development (Bc. / BSc. studies)',
          type: 'degree',
        },
        {
          institution: 'Unicorn University',
          program: 'Business Management (Bc. / BSc. studies)',
          type: 'degree',
        },
        {
          institution: 'Salesforce',
          program: 'Salesforce Certified Agentforce Specialist',
          type: 'certification',
        },
      ],
    },
    contact: {
      eyebrow: '05 — Contact',
      headline: 'Have an interesting project or looking for senior engineering leadership?',
      subtext:
        "I'd be glad to discuss B2B collaboration in Salesforce architecture, AI automation, or custom full-stack engineering.",
      primaryEmailCta: 'Send an Email',
      copyEmailLabel: 'Copy Email',
      copiedEmailLabel: 'Email Copied',
      directChannelsTitle: 'Direct Channels',
      billingCardTitle: 'Contractor & Billing Details',
      billingName: 'Tomáš Kanský',
      billingLegalForm: 'Registered Sole Proprietor (OSVČ, Czech Republic)',
      billingIcoLabel: 'Business ID (IČO)',
      billingIcoValue: '22202749',
      billingAddressLabel: 'Registered Seat',
      billingAddressValue: 'U Mlýnka 1072/6a, 664 91 Oslavany',
      billingBaseLabel: 'Engagement',
      billingBaseValue: 'B2B Contractor · Remote / CZ / EU',
      email: 'info@tomas-kansky.cz',
      githubDisplay: 'github.com/tomas-kansky',
      githubUrl: 'https://github.com/tomas-kansky',
      linkedinDisplay: 'linkedin.com/in/tomas-kansky',
      linkedinUrl: 'https://www.linkedin.com/in/tomas-kansky/',
      footerCopyright:
        '© 2026 Tomáš Kanský · Business ID (IČO): 22202749 · Independent IT Contractor',
      footerTagline: 'Enterprise Salesforce & Agentic AI Architecture',
    },
  },
};
