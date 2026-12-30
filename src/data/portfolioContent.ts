import type { Language, PortfolioContent } from '../types/portfolio';

export const PORTFOLIO_CONTENT: Record<Language, PortfolioContent> = {
  cs: {
    meta: {
      title: 'Tomáš Kanský | Senior Salesforce vývojář a AI architekt (OSVČ)',
      description:
        'Tomáš Kanský – Senior Salesforce vývojář a AI architekt (OSVČ, IČO 22202749). Přes 5 let praxe v bankovním CRM, post-akvizičních CPQ migracích, Kafka integracích a AI automatizaci.',
    },
    servicesMeta: {
      title: 'Služby a spolupráce | Tomáš Kanský – Salesforce & AI (OSVČ)',
      description:
        'B2B spolupráce na Salesforce architektuře, Apex/LWC vývoji, Kafka integracích a AI automatizaci. OSVČ (IČO 22202749), Brno / Praha / Remote EU.',
    },
    profileMeta: {
      title: 'Profil, CV & reference | Tomáš Kanský – Salesforce & AI (OSVČ)',
      description:
        'Kompletní profesní profil Tomáše Kanského: fotky, 5+ let praxe v České spořitelně, Keysight, ESI Group a CGI, certifikace Agentforce, Playground a LinkedIn reference.',
    },
    profileBanner: {
      eyebrow: 'Kompletní profil & CV · OSVČ · IČO 22202749',
      title: 'Strukturovaný profil, case studies & živé ukázky',
      subtitle:
        'Můj vlastní LinkedIn na vlastní doméně — kompletní zkušenosti, ověřené certifikace, reference, interaktivní Playground a detailní architektura projektů.',
      backToInteractive: 'Zpět na interaktivní úvod',
    },
    a11y: {
      skipToContent: 'Přejít na hlavní obsah',
      openMenu: 'Otevřít navigaci',
      closeMenu: 'Zavřít navigaci',
      switchLanguage: 'Přepnout jazyk',
    },
    nav: {
      brand: 'Tomáš Kanský',
      brandMeta: 'OSVČ · IČO 22202749',
      links: [
        { key: 'profile', label: 'Profil & CV', target: { type: 'route', kind: 'profile' } },
        { key: 'about', label: 'O mně', target: { type: 'section', id: 'about' } },
        { key: 'projects', label: 'Case studies', target: { type: 'section', id: 'projects' } },
        { key: 'playground', label: 'Playground', target: { type: 'section', id: 'playground' } },
        { key: 'experience', label: 'Zkušenosti', target: { type: 'section', id: 'experience' } },
        { key: 'services', label: 'Služby', target: { type: 'route', kind: 'services' } },
        { key: 'blog', label: 'Blog', target: { type: 'route', kind: 'blog' } },
      ],
      cta: 'Kontaktovat',
    },
    hero: {
      eyebrow: 'Tomáš Kanský · IČO 22202749 · OSVČ',
      badge: 'Senior Salesforce vývojář & AI architekt',
      headline:
        'Bankovní Salesforce, CPQ migrace a AI workflow, které šetří hodiny operativy.',
      subheadline:
        'Jsem Tomáš Kanský (5+ let praxe v České spořitelně, Keysight, ESI Group a CGI). Stavím integrace přes Apex, LWC a Apache Kafka, zavádím AI agenty s jasnou validací a pomáhám týmům s technickým přerodem jako IT Coach v Czechitas.',
      primaryCta: 'Domluvit spolupráci',
      secondaryCta: 'Projít case studies',
      canvasHint: 'Klikni pro kinetickou vlnu',
      quickLinksLabel: 'Přímé kanály',
      trustLabel: 'Prostředí a týmy',
      trustItems: [
        'Česká spořitelna',
        'Keysight Technologies',
        'ESI Group',
        'CGI · Sodexo',
        'Czechitas',
        'AngryGains',
      ],
      portraitAlt: 'Tomáš Kanský – Senior Salesforce vývojář a AI architekt',
      portraitCaption: 'Brno / Praha · Remote EU',
    },
    about: {
      eyebrow: '01 — O mně',
      title: 'Neptám se jen „Jak to postavit?“, ale i „Proč na tom záleží byznysu?“',
      paragraphs: [
        'Za více než 5 let v ekosystému Salesforce jsem pracoval na mezinárodních CPQ implementacích (CGI pro Sodexo), post-akviziční migraci Salesforce prostředí z ESI Group do Keysight Technologies i na nové generaci bankovní telefonie v České spořitelně. Kód vnímám jako prostředek, jak odstranit ruční chyby a zrychlit práci reálných lidí.',
        'Vedle CRM architektury stavím AI-assisted workflow, MCP integrace a nástroje pro automatizaci účetnictví i vývoje. Jako IT Coach v Czechitas předávám zkušenosti v Javě, C#, SQL, Salesforce a AI nástrojích. Kombinace softwarového vývoje a studia Managementu obchodu mi pomáhá rychle sladit technické rozhodnutí s rozpočtem a prioritami firmy.',
      ],
      photoAlt: 'Tomáš Kanský u notebooku při návrhu architektury',
      photoCaption: 'Architektura, kód i byznysový kontext',
      factsTitle: 'Základní profil',
      facts: [
        { label: 'Praxe', value: '5+ let · od 10/2021 (Salesforce)' },
        { label: 'Mentoring', value: 'IT Coach · Czechitas (od 01/2026)' },
        { label: 'Certifikace', value: 'Agentforce Specialist (#7306096)' },
        { label: 'Jazyky', value: 'CZ · EN (profesní) · SK' },
        { label: 'Právní forma', value: 'OSVČ · IČO 22202749' },
        { label: 'Působiště', value: 'Oslavany / Brno · Praha / Remote' },
      ],
      pillars: [
        {
          number: '01',
          title: 'Salesforce & Enterprise integrace',
          description:
            'Apex, LWC, Service & Sales Cloud, CPQ (Salesforce, Conga, Logik.io), Omni-Channel, Kafka a migrace po akvizicích.',
          tags: ['Apex & LWC', 'Apache Kafka', 'CPQ & Migrace'],
        },
        {
          number: '02',
          title: 'Agentic AI & Automatizace',
          description:
            'LLM pipeline se strukturovanou validací, MCP integrace, Agentforce a řízený vývoj s AI agenty bez kompromisu na bezpečnosti.',
          tags: ['Agentforce', 'Gemini API & MCP', 'Validace výstupů'],
        },
        {
          number: '03',
          title: 'Produkt & Technická dodávka',
          description:
            'Vlastní zkušenost z e-commerce (AngryGains.cz), webových zakázek (Zdravé Packy) i mentoringu budoucích vývojářek.',
          tags: ['AngryGains', 'End-to-End dodávka', 'Czechitas Coach'],
        },
      ],
    },
    projects: {
      eyebrow: '02 — Case studies',
      title: 'Vybrané projekty s architektonickým kontextem',
      subtitle:
        'Každý projekt má vlastní sdíletelnou a indexovatelnou stránku se zadáním, omezeními, diagramem architektury a konkrétním výsledkem.',
      filters: [
        { key: 'all', label: 'Vše' },
        { key: 'enterprise', label: 'Enterprise & Salesforce' },
        { key: 'ai', label: 'AI & Automatizace' },
        { key: 'web', label: 'Web & E-commerce' },
      ],
      architecturalLabel: 'Architektonický princip',
      detailButtonLabel: 'Otevřít case study',
      caseStudyLabels: {
        backToProjects: 'Zpět na všechny projekty',
        copyLink: 'Kopírovat odkaz',
        linkCopied: 'Odkaz zkopírován',
        role: 'Role',
        period: 'Období',
        teamContext: 'Tým & režim',
        scale: 'Rozsah / měřítko',
        diagramLabel: 'Schéma architektury (zjednodušený přehled)',
        challenge: 'Kontext a problém',
        constraints: 'Klíčová omezení',
        decisions: 'Architektonická rozhodnutí',
        architecture: 'Řešení a tok dat',
        outcomes: 'Výsledky a přínos',
        techStack: 'Technologie',
        links: 'Veřejné odkazy',
        prevProject: 'Předchozí case study',
        nextProject: 'Další case study',
        ctaHeading: 'Řešíte podobnou integraci nebo automatizaci?',
        ctaText:
          'Rád s vámi projdu zadání, architektonická rizika i realistický odhad dodávky v režimu B2B spolupráce (OSVČ).',
        ctaButton: 'Napsat k projektu',
      },
      items: [
        {
          id: 'enterprise-telephony-crm',
          slug: 'enterprise-telephony-crm',
          index: '01',
          category: 'enterprise',
          categoryLabel: 'Enterprise & Salesforce',
          title: 'Integrace bankovní telefonie do Salesforce CRM',
          role: 'Senior Salesforce Developer (OSVČ kontraktor)',
          period: '05/2026 – současnost',
          teamContext: 'Cross-functional bankovní tým (Team8 / Česká spořitelna)',
          scale: 'Kritický kontaktní systém v regulovaném bankovním prostředí',
          description:
            'Vedení Salesforce části implementace nové generace telefonie přímo do bankovního Service Cloud. Real-time události přes Apache Kafka, napojení na MS Teams SDK a řízené release pipeline přes GitHub Actions.',
          architecturalHighlight:
            'Asynchronní event-driven propojení Service Cloud ↔ Apache Kafka ↔ MS Teams SDK s přísným řízením rolí a auditovatelností.',
          techStack: [
            'Salesforce Service Cloud',
            'Apex',
            'LWC',
            'Apache Kafka',
            'MS Teams SDK',
            'GitHub Actions',
          ],
          confidentialityNote:
            'Interní bankovní systém pod NDA — bez neveřejných screenshotů a konkrétních objemových metrik.',
          detail: {
            seoTitle: 'Case Study: Bankovní telefonie v Salesforce | Tomáš Kanský',
            seoDescription:
              'Vedení Salesforce části implementace nové generace telefonie v České spořitelně: Service Cloud, Apex, LWC, Apache Kafka, MS Teams SDK a GitHub Actions.',
            challenge:
              'Modernizace telefonní vrstvy v bankovním CRM tak, aby operátoři měli okamžitý kontext volajícího klienta přímo v Service Cloud bez přepínání mezi aplikacemi.',
            constraints: [
              'Přísná bankovní bezpečnostní pravidla, správa uživatelských rolí a auditovatelnost přístupů',
              'Koordinace mezi týmy CRM, telefonie, interních mikroslužeb a MS Teams platformy',
              'Nutnost nasazovat změny řízeně bez narušení živého provozu kontaktního centra',
            ],
            decisions: [
              'Oddělení real-time hovorových událostí přes Apache Kafka namísto přímého synchronního pollingu',
              'Komponentní návrh uživatelského rozhraní v LWC napojeného na MS Teams SDK pro rychlou odezvu operátorů',
              'Automatizované CI/CD release pipeline v GitHub Actions a zapojení AI-assisted review do každodenního vývoje',
            ],
            architecture:
              'Příchozí a odchozí události z telefonní platformy procházejí přes Apache Kafka do interních mikroslužeb a Salesforce Service Cloud. Vrstva Apex/LWC zajišťuje směrování, správu oprávnění a kontext klienta přímo v okně operátora.',
            outcomes: [
              'Jednotné pracovní prostředí pro odbavování hovorů přímo uvnitř bankovního CRM',
              'Konzistentní správa uživatelských rolí a čisté napojení na interní mikroslužby',
              'Rychlejší a předvídatelnější dodávka změn díky automatizovaným GitHub Actions pipeline',
            ],
          },
        },
        {
          id: 'agentic-design-framework',
          slug: 'agentic-design-framework',
          index: '02',
          category: 'ai',
          categoryLabel: 'AI & Automatizace',
          title: 'Agentic Design Framework',
          role: 'Autor & architekt',
          period: '2026 – současnost',
          teamContext: 'Individuální vývoj (používáno napříč více repozitáři)',
          scale: 'Jednotný zdroj pravidel, skills a work logů pro 10+ aktivních projektů',
          description:
            'Centrální framework pro standardizaci práce s AI coding agenty napříč projekty. Zavádí sdílená architektonická pravidla, bezpečnostní pojistky (zero secrets in VCS), znovupoužitelné skills a denní Work Logy.',
          architecturalHighlight:
            'Zero-Footprint Git integrace bez submodulů: jeden Single Source of Truth načítaný přes autentizované Git CLI.',
          techStack: [
            'AI Agents',
            'MCP (Model Context Protocol)',
            'Markdown Architecture',
            'GitHub',
          ],
          confidentialityNote:
            'Centrální repozitář je udržován jako privátní (obsahuje interní workflow a fakturační skripty).',
          externalLinks: [
            { label: 'GitHub profil', url: 'https://github.com/tomas-kansky' },
          ],
          detail: {
            seoTitle: 'Case Study: Agentic Design Framework | Tomáš Kanský',
            seoDescription:
              'Zero-Footprint framework pro standardizaci práce s AI coding agenty napříč více repozitáři: rules, skills, bezpečnost a auditovatelné work logy.',
            challenge:
              'Při paralelním vývoji více projektů s AI coding agenty se rychle rozchází styl commitů, bezpečnostní hygiena (tajné klíče, testy) i sledovatelnost odpracovaného času.',
            constraints: [
              'Žádné kopírování pravidel do každého projektu a žádná režie s Git submoduly (.gitmodules)',
              'Musí fungovat napříč různými nástroji (Antigravity, Claude, Cursor) i nad privátním repozitářem',
              'Striktní zákaz ukládání hesel, hashů a tokenů do Git historie',
            ],
            decisions: [
              'Zero-Footprint napojení: cílový projekt má jen lehký AGENTS.md / GEMINI.md odkazující přes Git CLI na centrální repo',
              'Oddělení sdílených pravidel (rules/), znovupoužitelných dovedností (skills/) a projektových logů (work-logs/ vždy v cílovém projektu)',
              'Jednotné standardy pro Conventional Commits a fail-closed bezpečnostní pravidla',
            ],
            architecture:
              'Centrální repozitář definuje pravidla kvality, bezpečnosti, Git konvence a skripty pro inicializaci. Každý navázaný projekt udržuje pouze minimální odkaz a vlastní denní Work Logy svázané s reálnými commity.',
            outcomes: [
              'Konzistentní kvalita kódu, Conventional Commits a bezpečnostní kontrola před každým commitem',
              'Auditovatelná evidence práce (one-per-day work logy s přesnými časovými bloky a commity)',
              'Okamžitý onboarding nového repozitáře pomocí jednoho inicializačního skriptu',
            ],
          },
        },
        {
          id: 'dph-pipeline',
          slug: 'dph-pipeline',
          index: '03',
          category: 'ai',
          categoryLabel: 'AI & Automatizace',
          title: 'Automatizace DPH a účetních reportů (DPH Pipeline)',
          role: 'Architekt & vývojář',
          period: '2025 – 2026',
          teamContext: 'Solo dodávka (automatizace firemního účetnictví)',
          scale: 'Měsíční zpracování přijatých i vydaných dokladů bez ručního přepisování',
          description:
            'Pipeline pro extrakci dat z faktur a přípravu podkladů pro měsíční přiznání k DPH a Kontrolní hlášení. Kombinuje strukturovaný výstup Gemini API s deterministickou křížovou validací JSON/XML.',
          architecturalHighlight:
            'Deterministická validační vrstva nad výstupem LLM odděluje pravděpodobnostní čtení dokladů od přesné daňové aritmetiky.',
          techStack: [
            'Google Apps Script',
            'Gemini API',
            'JSON/XML Parsing',
            'Automated Validation',
          ],
          confidentialityNote:
            'Zdrojový kód a účetní vzorky zůstávají privátní kvůli citlivým finančním údajům.',
          detail: {
            seoTitle: 'Case Study: Automatizace DPH a faktur | Tomáš Kanský',
            seoDescription:
              'End-to-end automatizace zpracování faktur pro přiznání k DPH a Kontrolní hlášení s využitím Gemini API, Google Apps Script a deterministické validace.',
            challenge:
              'Ruční přepisování faktur do tabulek pro měsíční podání DPH a Kontrolního hlášení bylo zdlouhavé a náchylné na překlepy v IČO, DIČ, sazbách či DUZP.',
            constraints: [
              'Účetní data nelze slepě svěřit nekontrolovanému výstupu jazykového modelu',
              'Řešení musí zapadnout do stávajícího Google Workspace prostředí bez nové těžké infrastruktury',
              'Výstup musí zachovat přesné formátování pro kontrolu před odesláním účetní / finančnímu úřadu',
            ],
            decisions: [
              'Využití Gemini API výhradně pro strukturovanou extrakci do přísného JSON/XML schématu',
              'Programová validace základů daně, sazeb DPH, duplicit a povinných polí mimo LLM',
              'Nasazení přímo nad Google Apps Scriptem pro nulovou serverovou údržbu',
            ],
            architecture:
              'Doklady uložené v Google Workspace vstupují do automatizačního skriptu → Gemini API provede strukturovanou extrakci polí → deterministický validátor ověří součty, sazby a duplicity → vygeneruje se připravený přehled pro DPH a Kontrolní hlášení.',
            outcomes: [
              'Odstranění rutinního ručního přepisování dokladů při měsíčních uzávěrkách',
              'Zachycení podezřelých či neúplných dokladů ještě před předáním do účetnictví',
              'Nulové nároky na údržbu serverů díky běhu v Google Workspace',
            ],
          },
        },
        {
          id: 'angrygains',
          slug: 'angrygains',
          index: '04',
          category: 'web',
          categoryLabel: 'Web & E-commerce',
          title: 'AngryGains – Vlastní značka sportovní výživy & e-commerce',
          role: 'Spoluzakladatel & jednatel (Advanthon s.r.o.)',
          period: '2023 – současnost',
          teamContext: 'Zakladatelský tým · vlastní D2C provoz',
          scale: 'Kompletní D2C e-shop od vývoje receptury po automatizaci expedice',
          description:
            'Vybudování české značky čisté sportovní výživy a e-shopu od produktových receptur přes legislativu a dodavatele až po technickou správu, automatizaci objednávek a výkonnostní marketing.',
          architecturalHighlight:
            'Propojení e-shopové platformy s automatizovanými procesy objednávek, skladů a účetní operativy.',
          techStack: [
            'E-commerce',
            'Shoptet',
            'Process Automation',
            'Product Management',
          ],
          externalLinks: [
            { label: 'Navštívit angrygains.cz', url: 'https://www.angrygains.cz' },
          ],
          detail: {
            seoTitle: 'Case Study: AngryGains E-commerce | Tomáš Kanský',
            seoDescription:
              'Vybudování vlastní D2C značky sportovní výživy AngryGains.cz – od produktu a legislativy po automatizaci objednávek a správu e-shopu.',
            challenge:
              'Uvést vlastní značku sportovní výživy na konkurenční trh a provozovat e-shop s nízkou administrativní zátěží při malém týmu.',
            constraints: [
              'Přísná potravinářská legislativa, etiketování a řízení dodavatelského řetězce',
              'Omezený čas zakladatelů vedle hlavních IT projektů — nutnost maximální automatizace operativy',
            ],
            decisions: [
              'Volba Shoptetu jako stabilního e-commerce jádra místo zbytečného vývoje vlastního košíku',
              'Zaměření vlastního vývoje na automatizaci objednávek, fakturace a opakujících se procesů kolem expedice',
            ],
            architecture:
              'E-commerce jádro na Shoptetu je napojené na navazující automatizační toky pro zpracování objednávek, generování podkladů pro sklad a expedici i pravidelný finanční přehled v rámci Advanthon s.r.o.',
            outcomes: [
              'Úspěšné uvedení a živý provoz vlastní produktové řady na angrygains.cz',
              'Minimalizovaná ruční operativa díky automatizovanému zpracování objednávek',
              'Praktický byznysový pohled (P&L, marže, konverze) přenášený do návrhu B2B systémů',
            ],
          },
        },
        {
          id: 'desktop-ai-apps',
          slug: 'desktop-ai-apps',
          index: '05',
          category: 'ai',
          categoryLabel: 'AI & Automatizace',
          title: 'Desktopové AI & vzdělávací aplikace (Tauri / Cloud)',
          role: 'Full-Stack vývojář',
          period: '2025 – 2026',
          teamContext: 'Solo R&D a praktické nástroje',
          scale: 'Nativní desktop klient + edge backend na Cloudflare Workers & D1',
          description:
            'Sada nativních desktopových nástrojů — od multimodální AI aplikace simulující živý videohovor v reálném čase až po vzdělávací systém s cloudovou správou úloh a lokálním zámkem obrazovky.',
          architecturalHighlight:
            'Lehký nativní shell (Tauri v2 + Rust / WPF) propojený s nízkolatenčním Gemini Live API a edge backendem na Cloudflare Workers & D1.',
          techStack: [
            'Tauri v2',
            'Rust',
            'React',
            'Gemini Multimodal Live API',
            'Cloudflare Workers & D1',
            'Python',
          ],
          externalLinks: [
            {
              label: 'Repo: quest-lock-gate',
              url: 'https://github.com/tomas-kansky/quest-lock-gate',
            },
          ],
          detail: {
            seoTitle: 'Case Study: Desktopové AI a vzdělávací aplikace | Tomáš Kanský',
            seoDescription:
              'Nativní desktopové aplikace s Tauri v2, Rust, React, Gemini Multimodal Live API a Cloudflare Workers & D1 (včetně open-source projektu quest-lock-gate).',
            challenge:
              'Vytvořit rychlé nativní aplikace pro dvě odlišné situace: nízkolatenční obousměrnou multimodální komunikaci s AI a spolehlivé omezení herního PC podmíněné splněním vzdělávacích úloh.',
            constraints: [
              'Nízká paměťová náročnost a spolehlivý běh na Windows bez těžkých Electron balíčků',
              'U vzdělávací brány odolnost proti snadnému obcházení a vzdálená správa z mobilu / LAN',
            ],
            decisions: [
              'Tauri v2 + Rust (a u Windows kiosku nativní služba / WPF) pro malou stopu a přístup k OS API',
              'Cloudflare Workers & D1 jako levný a rychlý cloudový backend pro úlohy a stavy',
              'Přímý real-time streaming přes Gemini Multimodal Live API bez zbytečné zprostředkující vrstvy',
            ],
            architecture:
              'Desktopový klient zajišťuje systémovou integraci (obrazovka, zvuk, kiosk režim) a komunikuje buď s Gemini Multimodal Live API pro živý audiovizuální kontakt, nebo s API na Cloudflare Workers a SQL databází D1.',
            outcomes: [
              'Plynulý prototyp živého AI videohovoru v reálném čase',
              'Veřejný open-source projekt quest-lock-gate dostupný na GitHubu',
              'Ověřená edge architektura na Cloudflare Workers & D1 bez fixních serverových nákladů',
            ],
          },
        },
        {
          id: 'zdrave-packy',
          slug: 'zdrave-packy',
          index: '06',
          category: 'web',
          categoryLabel: 'Web & E-commerce',
          title: 'Zdravé Packy – Klientský web & lokální SEO',
          role: 'Web developer & konzultant',
          period: '2025 – 2026',
          teamContext: 'Přímá B2B dodávka pro veterinární fyzioterapii',
          scale: 'Produkční klientský web na Cloudflare s technickým SEO a Search Console',
          description:
            'Návrh, vývoj a nasazení moderní prezentace pro specializovanou veterinární fyzioterapii. Důraz na rychlé načítání, srozumitelnou strukturu služeb, lokální SEO a ověřenou indexaci.',
          architecturalHighlight:
            'Typově bezpečný React + TypeScript nasazený na Cloudflare edge s technickým SEO a čistou sémantikou HTML5.',
          techStack: [
            'React',
            'TypeScript',
            'Technical SEO',
            'Google Search Console',
          ],
          externalLinks: [
            { label: 'Navštívit zdravepacky.cz', url: 'https://zdravepacky.cz' },
          ],
          detail: {
            seoTitle: 'Case Study: Zdravé Packy – web a SEO | Tomáš Kanský',
            seoDescription:
              'Návrh a vývoj webu zdravepacky.cz v Reactu a TypeScriptu s důrazem na rychlost, responzivitu, lokální SEO a indexaci v Google Search Console.',
            challenge:
              'Připravit přehledný a důvěryhodný web pro specializovanou veterinární fyzioterapii, kde majitelé psů na mobilu rychle najdou nabízené procedury i kontakt.',
            constraints: [
              'Mobilní první návštěvnost vyžaduje okamžité načtení bez těžkých skriptů a builderů',
              'Lokální vyhledávání musí jasně chápat typ služeb a oblast působení',
            ],
            decisions: [
              'Vlastní lehký build v React + TypeScript namísto pomalého šablonového CMS',
              'Sémantické HTML5, strukturovaná metadata a napojení na Google Search Console',
              'Nasazení na Cloudflare Workers pro nízkou latenci z ČR a automatický HTTPS certifikát',
            ],
            architecture:
              'Staticky sestavená SPA aplikace servírovaná globálně z Cloudflare edge se správně nastaveným DNS, SSL, meta tagy a ověřenou indexací ve vyhledávačích.',
            outcomes: [
              'Živý, rychlý a responzivní web na vlastní doméně zdravepacky.cz',
              'Přehledná cesta uživatele od služby k objednání vyšetření',
              'Plně nastavené technické SEO a správa v Google Search Console',
            ],
          },
        },
      ],
    },
    playground: {
      eyebrow: '03 — Playground & živé ukázky',
      title: 'Experimenty, které demonstrují rychlost a kvalitu AI-assisted vývoje',
      subtitle:
        'Vedle firemních systémů stavím malé samostatné aplikace jako modulární subdomény. Nejsou to hračky — na reálném kódu ověřují architekturu, testy, UX a rychlost nasazení na Cloudflare.',
      demonstratesLabel: 'Co ukázka demonstruje',
      items: [
        {
          id: 'wordle',
          title: 'CZ Wordle (4písmenná česká slovní hra)',
          status: 'live',
          statusLabel: 'Živě online',
          subtitle: 'wordle.tomas-kansky.cz',
          description:
            'Modulární webová hra s plnou českou diakritikou (A ≠ Á, R ≠ Ř, U ≠ Ů), vlastním vyčištěným slovníkem (777 tajenek, 1 260 povolených tipů), denní výzvou podle pražského času a AI-ready vrstvou pro budoucí nápovědy.',
          demonstrates: [
            'Čistá doménová logika v TypeScript strict + unit testy ve Vitest',
            'Dvoufázové vyhodnocování duplicit a NFC normalizace české diakritiky',
            'Samostatné repo a nezávislý Cloudflare Worker s vlastní subdoménou',
          ],
          techStack: ['React 19', 'TypeScript', 'Vitest', 'Cloudflare Workers'],
          liveUrl: 'https://wordle.tomas-kansky.cz',
          repoUrl: 'https://github.com/tomas-kansky/cz-wordle',
          embedUrl: 'https://wordle.tomas-kansky.cz',
          openLabel: 'Otevřít wordle.tomas-kansky.cz',
          repoLabel: 'GitHub',
          embedToggleOpen: 'Vyzkoušet živě přímo zde',
          embedToggleClose: 'Skrýt živý náhled',
          embedDisclaimer:
            'Načítá se až po kliknutí (lazy iframe), aby vůbec nezpomaloval hlavní portfolio.',
        },
        {
          id: 'snow-drive',
          title: 'Drift Rally 3D (Fyzikální jízda na sněhu)',
          status: 'live',
          statusLabel: 'Živě online',
          subtitle: 'rally.tomas-kansky.cz',
          description:
            'Interaktivní 3D arkádová rally na zasněžené horské trati s reálnou fyzikou vozidla (AWD odpružení, drift ruční brzdou, skoky na horizontu), časovkou přes 8 zlatých bran, kompasem, rekordy i volnou jízdou.',
          demonstrates: [
            'Reálná 3D fyzika přes cannon-es (Heightfield, RaycastVehicle) oddělená od React UI',
            'Procedural alpská Three.js scéna, stopy pneumatik, částice sněhu a 2 kamery',
            '22 Vitest unit testů, kompaktní embed (?embed=1) a nezávislý Cloudflare Worker',
          ],
          techStack: ['React 19', 'TypeScript', 'Three.js', 'cannon-es', 'Vitest', 'Cloudflare Workers'],
          liveUrl: 'https://rally.tomas-kansky.cz',
          repoUrl: 'https://github.com/tomas-kansky/tomas-kansky-websites-drift-rally',
          embedUrl: 'https://rally.tomas-kansky.cz/?embed=1',
          openLabel: 'Otevřít rally.tomas-kansky.cz',
          repoLabel: 'GitHub',
          embedToggleOpen: 'Vyzkoušet 3D jízdu přímo zde',
          embedToggleClose: 'Skrýt živý náhled',
          embedDisclaimer:
            'Načítá se až po kliknutí (lazy iframe). Po kliknutí do scény řídíš přes WASD / šipky a Space bez posouvání stránky.',
        },
      ],
    },
    techStack: {
      eyebrow: '04 — Technologie a domény',
      title: 'Produkční stack, se kterým denně pracuji',
      subtitle:
        'Nástroje a platformy pokrývající bankovní Salesforce, integrace mikroslužeb, AI agenty i webový vývoj.',
      domains: [
        {
          key: 'salesforce',
          title: 'Salesforce Ecosystem',
          subtitle: 'Enterprise CRM architektura, vývoj na míru a Agentforce AI',
          items: [
            'Apex',
            'Lightning Web Components (LWC)',
            'SOQL',
            'Sales & Service Cloud',
            'Salesforce CPQ',
            'Conga & Logik.io',
            'Agentforce',
            'Data Cloud',
            'Omni-Channel',
            'Copado',
          ],
        },
        {
          key: 'ai',
          title: 'AI & Automation',
          subtitle: 'Agentní workflow, orchestrace LLM a spolehlivá validace výstupů',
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
            'REST / Apache Kafka',
          ],
        },
        {
          key: 'devops',
          title: 'DevOps & Tools',
          subtitle: 'Verzování, automatizované release pipeline a testování',
          items: [
            'Git',
            'GitHub Actions',
            'Docker',
            'Linux (Ubuntu)',
            'CI/CD Pipelines',
            'Vitest',
            'VS Code',
          ],
        },
      ],
    },
    timeline: {
      eyebrow: '05 — Zkušenosti a vzdělání',
      title: 'Konkrétní kariérní osa, mentoring a ověřené certifikace',
      subtitle:
        'Přesná časová osa rolí od roku 2021 — od mezinárodního CPQ poradenství přes post-akviziční migrace až po vedení telefonie v bankovním CRM.',
      experienceHeading: 'Kariérní milníky',
      educationHeading: 'Certifikace & vzdělání',
      currentBadge: 'Současnost',
      degreeBadge: 'Vzdělání',
      certificationBadge: 'Certifikace',
      experiences: [
        {
          period: '05/2026 – současnost',
          location: 'Praha / Remote',
          role: 'Senior Salesforce Developer',
          organization: 'Kontraktor (OSVČ) – Česká spořitelna via Team8',
          description:
            'Vedení Salesforce části implementace nové generace telefonie v bankovním CRM, integrace přes Apache Kafka a MS Teams SDK, AI agentní workflow a CI/CD.',
          isCurrent: true,
          highlights: [
            'Architektura a vývoj Apex/LWC pro kritické prostředí kontaktního centra',
            'Správa CI/CD release pipeline v GitHub Actions a integrace AI nástrojů do týmového vývoje',
          ],
        },
        {
          period: '01/2026 – současnost',
          location: 'Brno',
          role: 'IT Coach / Mentor',
          organization: 'Czechitas',
          description:
            'Technické vedení a mentoring žen měnících kariéru do IT. Důraz na praktické principy softwarového inženýrství, nejen na syntaxi.',
          isCurrent: true,
          highlights: [
            'Výuka v oblastech Java, C#, SQL, Salesforce a praktické využití AI nástrojů',
            'Rozvoj čitelnosti kódu, dekompozice problémů a přípravy na reálné projekty',
          ],
        },
        {
          period: '04/2023 – 05/2026',
          location: 'ČR (mezinárodní tým)',
          role: 'Salesforce Developer',
          organization: 'Keysight Technologies (dříve ESI Group)',
          description:
            '3+ roky rozvoje CPQ, Sales a Service Cloud. Klíčová role při post-akviziční migraci Salesforce prostředí ESI Group do infrastruktury Keysight Technologies.',
          highlights: [
            'Implementace a ladění Salesforce CPQ ve spolupráci s konzultanty Salesforce Inc.',
            'Migrace dat, procesů a integrací po akvizici ESI společností Keysight',
          ],
        },
        {
          period: '2023 – současnost',
          location: 'ČR',
          role: 'Spoluzakladatel & jednatel',
          organization: 'Advanthon s.r.o.',
          description:
            'Provoz vlastní značky sportovní výživy AngryGains.cz a vybraných produktových / webových projektů.',
          isCurrent: true,
          highlights: [
            'Kompletní řízení e-commerce provozu od dodavatelů po automatizaci objednávek',
            'Přímý kontakt s byznysovou realitou (ekonomika, marketing, zákaznická podpora)',
          ],
        },
        {
          period: '10/2021 – 03/2023',
          location: 'Brno',
          role: 'Salesforce Developer / Analyst',
          organization: 'CGI (klient: Sodexo)',
          description:
            'Implementace Salesforce Sales Cloud, Salesforce CPQ a souvisejících systémových integrací v malém konzultačním týmu.',
          highlights: [
            'Dodávka prodejních a cenotvorných (CPQ) procesů pro mezinárodního klienta Sodexo',
            'Technická analýza požadavků a integrace Salesforce s okolními systémy',
          ],
        },
      ],
      education: [
        {
          institution: 'Salesforce',
          program: 'Salesforce Certified Agentforce Specialist',
          period: 'Vydáno 12/2025',
          type: 'certification',
          credentialId: 'ID: 7306096',
          credentialUrl: 'https://trailhead.salesforce.com/en/credentials/agentforcespecialist',
          verifyLabel: 'Oficiální certifikace',
          note: 'Doplněno o kurzy Agentblazer Legend 2025 & 2026',
        },
        {
          institution: 'ENGETO',
          program: 'ENGETO Java Academy',
          period: 'Vydáno 03/2026',
          type: 'certification',
          credentialId: 'ID: 2026_JB_125',
          credentialUrl:
            'https://engetofileserver.blob.core.windows.net/files/6691750522552586-certificate_2026_JB_125_Kansk%C3%BD.pdf',
          verifyLabel: 'Otevřít PDF certifikát',
        },
        {
          institution: 'Unicorn University',
          program: 'Management obchodu (Bc., 2023–2026)',
          type: 'degree',
          note: 'Obchod, ekonomika a řízení projektů (LinkedIn profil: dokončení 06/2026)',
        },
        {
          institution: 'Unicorn University',
          program: 'Softwarový vývoj (Bc. studium)',
          type: 'degree',
          note: 'Rozšíření technického základu paralelně k praxi',
        },
        {
          institution: 'Università degli Studi Niccolò Cusano (Řím)',
          program: 'Economics — Erasmus pobyt (2025)',
          period: '02/2025 – 06/2025',
          type: 'degree',
        },
      ],
    },
    proof: {
      eyebrow: 'Reference & ověření',
      title: 'Co o spolupráci říkají kolegové',
      testimonialLabel: 'Ověřená reference z LinkedIn',
      certificationsLabel: 'Veřejné certifikace a odznaky',
      testimonial: {
        quote:
          'S Tomášem jsem spolupracovala na marketingovém projektu zaměřeném na digitální komunikaci, online kanály a SEO optimalizaci. Má silný cit pro věc, k práci přistupuje prakticky a rychle pozná, co skutečně dává smysl a přináší výsledky. Je spolehlivý, samostatný a vnáší do týmu energii.',
        author: 'Adéla Miturová',
        context: 'Spolupráce na digitálním a SEO projektu (Unicorn University, 2025–2026)',
        sourceLabel: 'Zobrazit doporučení na LinkedInu',
        sourceUrl: 'https://www.linkedin.com/in/tomas-kansky/',
      },
    },
    services: {
      eyebrow: 'B2B služby (OSVČ · IČO 22202749)',
      title: 'Jak můžeme spolupracovat na vašem dalším projektu',
      subtitle:
        'Nabízím seniorní kapacitu přímo bez zbytečných vrstev agentury — ať už potřebujete posílit Salesforce tým, zautomatizovat operativu přes AI, nebo postavit rychlé MVP.',
      backHome: 'Zpět na úvod',
      deliverablesLabel: 'Typické výstupy',
      scopeLabel: 'Typický režim',
      processTitle: 'Jak spolupráce probíhá',
      processSteps: [
        {
          number: '01',
          title: 'Úvodní 20min call zdarma',
          text: 'Probereme kontext, cíl, omezení a ověříme, jestli vám moje expertiza dává smysl.',
        },
        {
          number: '02',
          title: 'Návrh architektury a rozsahu',
          text: 'Dostanete jasný návrh postupu, rizik a realistického časového i finančního rámce.',
        },
        {
          number: '03',
          title: 'Iterativní dodávka s logy',
          text: 'Průběžné commity, PR/review, dokumentace a transparentní vykazování přes Work Logy.',
        },
      ],
      packages: [
        {
          number: '01',
          title: 'Salesforce architektura & senior vývoj',
          idealFor: 'Banky, technologické firmy a enterprise CRM týmy',
          description:
            'Návrh a implementace v Apex, LWC, Service & Sales Cloud a CPQ. Zkušenosti s migracemi po akvizicích, integracemi přes Apache Kafka / REST a CI/CD v GitHub Actions.',
          deliverables: [
            'Vývoj Apex, LWC a komplexních integrací (REST, Kafka, MS Teams SDK)',
            'Technická podpora při CPQ optimalizaci a migracích instancí',
            'Nastavení nebo revize CI/CD release pipeline a code review',
          ],
          typicalScope: 'Dlouhodobý B2B kontrakt (T&M) nebo vymezený balík',
        },
        {
          number: '02',
          title: 'AI agenti & automatizace procesů',
          idealFor: 'Firmy zahlcené ruční administrativou a interní operativou',
          description:
            'Navrhuji praktické AI workflow nad Gemini API, Agentforce a MCP servery. U citlivých procesů (např. faktury a DPH) odděluji LLM extrakci od deterministické validace.',
          deliverables: [
            'Návrh a nasazení LLM pipeline se strukturovaným výstupem (JSON/XML)',
            'Automatizace v Google Apps Script, Cloudflare Workers nebo interním API',
            'Zavedení standardů pro AI-assisted vývoj (pravidla, bezpečnost, logování)',
          ],
          typicalScope: 'Fixní MVP (2–6 týdnů) nebo navazující rozvoj',
        },
        {
          number: '03',
          title: 'Web, SEO & technický consulting',
          idealFor: 'B2B projekty, služby a zakladatele potřebující rychlý výstup',
          description:
            'Od technické konzultace a auditu po rychlé, indexovatelné weby a interaktivní aplikace v React, TypeScript a Cloudflare Workers.',
          deliverables: [
            'Moderní rychlý web s čistým technickým SEO (sitemap, hreflang, schema)',
            'Propojení na doménu, Cloudflare DNS, SSL a Google Search Console',
            'Konzultace a mentoring v oblastech Salesforce, Java/C# a AI nástrojů',
          ],
          typicalScope: 'Fixní projekt nebo hodinová konzultace',
        },
      ],
      ctaHeading: 'Potřebujete posilu do týmu nebo konkrétní automatizaci?',
      ctaText:
        'Pošlete krátké zadání přes formulář níže — ozvu se zpravidla do 24 hodin v pracovní dny.',
      ctaButton: 'Přejít na poptávkový formulář',
      photoAlt: 'Tomáš Kanský v tmavě modrém saku — přímá B2B spolupráce',
    },
    contact: {
      eyebrow: '06 — Kontakt & spolupráce',
      headline: 'Máte konkrétní zadání nebo hledáte seniorního Salesforce vývojáře?',
      subtext:
        'Napište mi rovnou přes krátký formulář nebo e-mail. Odpovídám do 24 hodin v pracovní dny.',
      photoAlt: 'Tomáš Kanský v tmavě modrém saku',
      directContactNote: 'Jednáte přímo se mnou — bez obchodníků a agenturních vrstev.',
      primaryEmailCta: 'Napsat e-mail',
      copyEmailLabel: 'Kopírovat e-mail',
      copiedEmailLabel: 'E-mail zkopírován',
      engagementTitle: 'Podmínky a dostupnost',
      engagementFacts: [
        { label: 'Model spolupráce', value: 'B2B (OSVČ · T&M / fixní rozsah)' },
        { label: 'Dostupnost', value: 'Konzultace & vybrané zakázky (start dohodou)' },
        { label: 'Sazba', value: 'Dle rozsahu a délky (na dotaz)' },
        { label: 'Lokalita & časové pásmo', value: 'Brno / Praha · Remote EU (CET)' },
        { label: 'Doba odezvy', value: 'Do 24 h (pracovní dny)' },
      ],
      formTitle: 'Rychlá poptávka',
      formSubtitle:
        'Formulář sestaví strukturovaný e-mail přímo ve vašem klientovi (neukládám žádná data na server).',
      formNameLabel: 'Jméno a firma',
      formNamePlaceholder: 'Např. Jana Nováková, Acme s.r.o.',
      formEmailLabel: 'Váš e-mail',
      formEmailPlaceholder: 'jana@firma.cz',
      formTopicLabel: 'Téma spolupráce',
      formTopics: [
        'Salesforce / CPQ',
        'AI & automatizace',
        'Web / MVP',
        'Konzultace / mentoring',
      ],
      formMessageLabel: 'Stručný popis (cíl, termín, kontext)',
      formMessagePlaceholder:
        'Popište prosím v pár větách, co řešíte a jaký je ideální termín startu...',
      formSubmitLabel: 'Otevřít připravený e-mail',
      formCopyBriefLabel: 'Zkopírovat text zadání',
      formCopiedBriefLabel: 'Zadání zkopírováno',
      formNote: 'Bez registrace a bez cookies — data odchází přímo z vašeho e-mailového klienta.',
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
      footerTagline: 'Salesforce & AI Architecture · tomas-kansky.cz',
    },
  },
  en: {
    meta: {
      title: 'Tomáš Kanský | Senior Salesforce Developer & AI Systems Architect',
      description:
        'Tomáš Kanský – Senior Salesforce Developer and AI Systems Architect (Independent Contractor, ID 22202749). 5+ years across banking CRM, post-acquisition CPQ migrations, Kafka integrations, and AI automation.',
    },
    servicesMeta: {
      title: 'Services & Collaboration | Tomáš Kanský – Salesforce & AI',
      description:
        'B2B contracting in Salesforce architecture, Apex/LWC development, Kafka integrations, and AI automation. Based in Czech Republic (CET), Remote EU.',
    },
    profileMeta: {
      title: 'Profile, CV & References | Tomáš Kanský – Salesforce & AI',
      description:
        'Full professional profile of Tomáš Kanský: photos, 5+ years across Česká spořitelna, Keysight, ESI Group, and CGI, Agentforce certification, Playground demos, and LinkedIn recommendations.',
    },
    profileBanner: {
      eyebrow: 'Full Profile & CV · Independent Contractor · ID 22202749',
      title: 'Structured Profile, Case Studies & Live Playground',
      subtitle:
        'My own LinkedIn on my own domain — full timeline, verified credentials, references, interactive Playground demos, and detailed system architecture.',
      backToInteractive: 'Back to interactive intro',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchLanguage: 'Switch language',
    },
    nav: {
      brand: 'Tomáš Kanský',
      brandMeta: 'Independent Contractor · ID 22202749',
      links: [
        { key: 'profile', label: 'Profile & CV', target: { type: 'route', kind: 'profile' } },
        { key: 'about', label: 'About', target: { type: 'section', id: 'about' } },
        { key: 'projects', label: 'Case Studies', target: { type: 'section', id: 'projects' } },
        { key: 'playground', label: 'Playground', target: { type: 'section', id: 'playground' } },
        { key: 'experience', label: 'Experience', target: { type: 'section', id: 'experience' } },
        { key: 'services', label: 'Services', target: { type: 'route', kind: 'services' } },
        { key: 'blog', label: 'Blog', target: { type: 'route', kind: 'blog' } },
      ],
      cta: 'Get in Touch',
    },
    hero: {
      eyebrow: 'Tomáš Kanský · Business ID 22202749 · Independent Contractor',
      badge: 'Senior Salesforce Developer & AI Systems Architect',
      headline:
        'Banking Salesforce, CPQ migrations, and AI workflows built for measurable output.',
      subheadline:
        "I'm Tomáš Kanský (5+ years across Česká spořitelna, Keysight, ESI Group, and CGI). I build Apex, LWC, and Apache Kafka integrations, ship validated AI automation pipelines, and mentor incoming engineers as an IT Coach at Czechitas.",
      primaryCta: 'Discuss Collaboration',
      secondaryCta: 'Browse Case Studies',
      canvasHint: 'Click for kinetic wave',
      quickLinksLabel: 'Direct channels',
      trustLabel: 'Teams & environments',
      trustItems: [
        'Česká spořitelna',
        'Keysight Technologies',
        'ESI Group',
        'CGI · Sodexo',
        'Czechitas',
        'AngryGains',
      ],
      portraitAlt: 'Tomáš Kanský – Senior Salesforce Developer & AI Systems Architect',
      portraitCaption: 'Brno / Prague · Remote EU',
    },
    about: {
      eyebrow: '01 — About',
      title: 'I ask not only “How should we build this?” but “Why does this matter to the business?”',
      paragraphs: [
        'Over 5+ years in the Salesforce ecosystem, I have delivered global CPQ implementations (CGI for Sodexo), a post-acquisition Salesforce migration from ESI Group into Keysight Technologies, and next-generation banking telephony at Česká spořitelna. Code is a tool to cut manual errors and speed up real operational teams.',
        'Alongside CRM architecture, I build AI-assisted workflows, MCP integrations, and automated tax/reporting pipelines. As an IT Coach at Czechitas, I mentor career-changers across Java, C#, SQL, Salesforce, and AI tooling. Combining software engineering with Business Management studies helps keep architecture aligned with real commercial priorities.',
      ],
      photoAlt: 'Tomáš Kanský working on architecture at a laptop',
      photoCaption: 'Architecture, code & business context',
      factsTitle: 'Contractor Snapshot',
      facts: [
        { label: 'Experience', value: '5+ years · since 10/2021 (Salesforce)' },
        { label: 'Mentoring', value: 'IT Coach · Czechitas (since 01/2026)' },
        { label: 'Certification', value: 'Agentforce Specialist (#7306096)' },
        { label: 'Languages', value: 'CZ · EN (professional) · SK' },
        { label: 'Legal Status', value: 'Sole Proprietor · ID 22202749' },
        { label: 'Base', value: 'Brno Region / Prague · Remote EU' },
      ],
      pillars: [
        {
          number: '01',
          title: 'Salesforce & Enterprise Integrations',
          description:
            'Apex, LWC, Service & Sales Cloud, CPQ (Salesforce, Conga, Logik.io), Omni-Channel, Kafka, and post-acquisition migrations.',
          tags: ['Apex & LWC', 'Apache Kafka', 'CPQ & Migrations'],
        },
        {
          number: '02',
          title: 'Agentic AI & Automation',
          description:
            'LLM pipelines with deterministic validation, MCP integrations, Agentforce, and structured AI-assisted development workflows.',
          tags: ['Agentforce', 'Gemini API & MCP', 'Output Validation'],
        },
        {
          number: '03',
          title: 'Product & Technical Delivery',
          description:
            'First-hand ownership across e-commerce (AngryGains.cz), client web delivery (Zdravé Packy), and engineering mentorship.',
          tags: ['AngryGains', 'End-to-End Delivery', 'Czechitas Coach'],
        },
      ],
    },
    projects: {
      eyebrow: '02 — Case Studies',
      title: 'Selected projects with architectural context',
      subtitle:
        'Each case study has its own shareable, indexable URL detailing constraints, architecture diagrams, key decisions, and outcomes.',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'enterprise', label: 'Enterprise & Salesforce' },
        { key: 'ai', label: 'AI & Automation' },
        { key: 'web', label: 'Web & E-commerce' },
      ],
      architecturalLabel: 'Architectural Principle',
      detailButtonLabel: 'Open Case Study',
      caseStudyLabels: {
        backToProjects: 'Back to all projects',
        copyLink: 'Copy link',
        linkCopied: 'Link copied',
        role: 'Role',
        period: 'Timeline',
        teamContext: 'Team & setup',
        scale: 'Scale / scope',
        diagramLabel: 'Architecture diagram (simplified overview)',
        challenge: 'Context & Problem',
        constraints: 'Key Constraints',
        decisions: 'Architectural Decisions',
        architecture: 'Solution & Data Flow',
        outcomes: 'Outcomes & Impact',
        techStack: 'Tech Stack',
        links: 'Public Links',
        prevProject: 'Previous case study',
        nextProject: 'Next case study',
        ctaHeading: 'Tackling a similar integration or automation?',
        ctaText:
          'Happy to review scope, architectural risks, and a realistic delivery plan under a direct B2B contract.',
        ctaButton: 'Inquire about this area',
      },
      items: [
        {
          id: 'enterprise-telephony-crm',
          slug: 'enterprise-telephony-crm',
          index: '01',
          category: 'enterprise',
          categoryLabel: 'Enterprise & Salesforce',
          title: 'Banking Telephony Integration in Salesforce CRM',
          role: 'Senior Salesforce Developer (B2B Contractor)',
          period: '05/2026 – Present',
          teamContext: 'Cross-functional banking team (Team8 / Česká spořitelna)',
          scale: 'Mission-critical contact center inside a regulated banking CRM',
          description:
            'Leading the Salesforce-side implementation of a next-generation telephony solution directly in Service Cloud. Real-time events via Apache Kafka, MS Teams SDK integration, and automated CI/CD release pipelines via GitHub Actions.',
          architecturalHighlight:
            'Asynchronous event-driven orchestration across Service Cloud ↔ Apache Kafka ↔ MS Teams SDK with strict role governance.',
          techStack: [
            'Salesforce Service Cloud',
            'Apex',
            'LWC',
            'Apache Kafka',
            'MS Teams SDK',
            'GitHub Actions',
          ],
          confidentialityNote:
            'Internal banking system under NDA — private screenshots and volume metrics are intentionally excluded.',
          detail: {
            seoTitle: 'Case Study: Banking Telephony in Salesforce | Tomáš Kanský',
            seoDescription:
              'Leading the Salesforce-side telephony implementation at Česká spořitelna: Service Cloud, Apex, LWC, Apache Kafka, MS Teams SDK, and GitHub Actions.',
            challenge:
              'Modernize the telephony layer inside a banking CRM so agents get real-time caller context directly inside Service Cloud without juggling separate tools.',
            constraints: [
              'Strict banking security requirements, role-based access control, and full auditability',
              'Multi-team coordination across CRM, telephony, internal microservices, and MS Teams',
              'Zero-disruption progressive releases into live contact-center operations',
            ],
            decisions: [
              'Decoupled real-time call events via Apache Kafka instead of brittle synchronous polling',
              'Built modular LWC components integrated with MS Teams SDK for low-friction agent workflows',
              'Automated CI/CD release pipelines with GitHub Actions alongside AI-assisted development review',
            ],
            architecture:
              'Inbound and outbound telephony events stream through Apache Kafka into internal microservices and Salesforce Service Cloud. An Apex/LWC layer governs routing, permissions, and live caller context in the agent workspace.',
            outcomes: [
              'Unified call-handling workspace embedded directly inside the banking CRM',
              'Consistent role governance and resilient microservice connectivity',
              'Faster, predictable releases through automated GitHub Actions pipelines',
            ],
          },
        },
        {
          id: 'agentic-design-framework',
          slug: 'agentic-design-framework',
          index: '02',
          category: 'ai',
          categoryLabel: 'AI & Automation',
          title: 'Agentic Design Framework',
          role: 'Author & Architect',
          period: '2026 – Present',
          teamContext: 'Solo engineering standard (used across 10+ repositories)',
          scale: 'Single source of truth for rules, skills, security, and work logs',
          description:
            'Centralized framework standardizing AI coding agent workflows across multiple repositories. Enforces shared engineering rules, zero-secrets security policies, reusable skills, and daily auditable work logs.',
          architecturalHighlight:
            'Zero-Footprint Git integration with no submodules: a single source of truth loaded directly via authenticated Git CLI.',
          techStack: [
            'AI Agents',
            'MCP (Model Context Protocol)',
            'Markdown Architecture',
            'GitHub',
          ],
          confidentialityNote:
            'The central repository is private because it holds internal workflow and invoicing scripts.',
          externalLinks: [
            { label: 'GitHub Profile', url: 'https://github.com/tomas-kansky' },
          ],
          detail: {
            seoTitle: 'Case Study: Agentic Design Framework | Tomáš Kanský',
            seoDescription:
              'Zero-Footprint framework standardizing AI coding agents across repositories: rules, skills, zero-secrets hygiene, and auditable work logs.',
            challenge:
              'When using AI coding agents across many repositories simultaneously, commit conventions, security hygiene, and engineering traceability quickly drift.',
            constraints: [
              'No duplicated rule files across client repos and zero Git submodule (.gitmodules) overhead',
              'Must work consistently across tools (Antigravity, Claude, Cursor) with a private source repo',
              'Zero tolerance for passwords, precomputed hashes, or tokens in Git history',
            ],
            decisions: [
              'Zero-Footprint wiring: target repos carry only a lightweight AGENTS.md / GEMINI.md pointing to the central Git repo',
              'Clean separation between shared rules/skills and project-local daily work-logs/',
              'Mandatory Conventional Commits and fail-closed security checklists before every commit',
            ],
            architecture:
              'A central private Git repo stores quality rules, security guardrails, reusable skills, and onboarding scripts. Each connected project stays clean and records its own commit-linked daily Work Logs.',
            outcomes: [
              'Consistent commit format, security hygiene, and delivery quality across projects',
              'Auditable daily Work Logs linking engineering time directly to Git commits',
              'One-command onboarding for any new repository',
            ],
          },
        },
        {
          id: 'dph-pipeline',
          slug: 'dph-pipeline',
          index: '03',
          category: 'ai',
          categoryLabel: 'AI & Automation',
          title: 'VAT & Accounting Automation Pipeline',
          role: 'Architect & Developer',
          period: '2025 – 2026',
          teamContext: 'Solo delivery (accounting automation)',
          scale: 'Monthly ingestion of incoming and outgoing invoices without manual typing',
          description:
            'End-to-end invoice extraction pipeline generating structured inputs for monthly Czech VAT returns and Control Statements. Pairs structured Gemini API extraction with deterministic JSON/XML validation.',
          architecturalHighlight:
            'Deterministic validation layer separates probabilistic LLM document reading from exact tax arithmetic.',
          techStack: [
            'Google Apps Script',
            'Gemini API',
            'JSON/XML Parsing',
            'Automated Validation',
          ],
          confidentialityNote:
            'Source code and accounting samples remain private due to sensitive financial records.',
          detail: {
            seoTitle: 'Case Study: VAT & Accounting Automation | Tomáš Kanský',
            seoDescription:
              'Automated invoice processing pipeline for Czech VAT returns and Control Statements using Gemini API, Google Apps Script, and deterministic validation.',
            challenge:
              'Manually transcribing invoices into monthly VAT and Control Statement spreadsheets was slow and prone to typos in IDs, VAT rates, and tax dates.',
            constraints: [
              'Tax reporting cannot rely on unchecked LLM outputs',
              'Must fit existing Google Workspace workflows without new server infrastructure',
              'Outputs must be review-ready before handoff to accounting / tax filing',
            ],
            decisions: [
              'Used Gemini API strictly for structured extraction into strict JSON/XML schemas',
              'Implemented programmatic checks for tax bases, VAT rates, duplicates, and required fields outside the LLM',
              'Deployed directly on Google Apps Script for zero server maintenance',
            ],
            architecture:
              'Documents in Google Workspace trigger the Apps Script pipeline → Gemini API extracts structured invoice fields → deterministic validators verify totals, rates, and duplicates → structured summaries are produced for VAT & Control Statements.',
            outcomes: [
              'Eliminated repetitive manual invoice transcription during monthly closings',
              'Flagged inconsistent or incomplete invoices prior to accounting handoff',
              'Zero hosting overhead inside existing Google Workspace tooling',
            ],
          },
        },
        {
          id: 'angrygains',
          slug: 'angrygains',
          index: '04',
          category: 'web',
          categoryLabel: 'Web & E-commerce',
          title: 'AngryGains – Sports Nutrition Brand & E-commerce',
          role: 'Co-founder & Managing Director (Advanthon s.r.o.)',
          period: '2023 – Present',
          teamContext: 'Founding team · direct-to-consumer operations',
          scale: 'Full D2C storefront from product formulation to automated fulfillment',
          description:
            'Built a proprietary clean sports nutrition brand and online store covering product formulation, food compliance, supply chain, technical ops, order automation, and performance marketing.',
          architecturalHighlight:
            'E-commerce core paired with automated order, inventory, and accounting handoff workflows.',
          techStack: [
            'E-commerce',
            'Shoptet',
            'Process Automation',
            'Product Management',
          ],
          externalLinks: [
            { label: 'Visit angrygains.cz', url: 'https://www.angrygains.cz' },
          ],
          detail: {
            seoTitle: 'Case Study: AngryGains E-commerce | Tomáš Kanský',
            seoDescription:
              'Building the D2C sports nutrition brand AngryGains.cz — product launch, regulatory compliance, Shoptet storefront, and fulfillment automation.',
            challenge:
              'Launch an independent clean sports nutrition brand and run a D2C storefront with lean operational overhead alongside full-time engineering work.',
            constraints: [
              'Food regulatory compliance, labeling rules, and supplier coordination',
              'Small founding team — repetitive operational steps had to be automated early',
            ],
            decisions: [
              'Selected Shoptet as a reliable commerce core instead of rebuilding cart infrastructure',
              'Focused custom effort on order automation, invoicing handoff, and marketing funnels',
            ],
            architecture:
              'Shoptet powers the customer-facing storefront and feeds automated order handling, fulfillment prep, and financial reporting workflows under Advanthon s.r.o.',
            outcomes: [
              'Live direct-to-consumer brand running at angrygains.cz',
              'Reduced manual operational overhead across daily order processing',
              'Real P&L, margin, and conversion ownership applied to B2B software architecture',
            ],
          },
        },
        {
          id: 'desktop-ai-apps',
          slug: 'desktop-ai-apps',
          index: '05',
          category: 'ai',
          categoryLabel: 'AI & Automation',
          title: 'Interactive Desktop AI & Educational Apps',
          role: 'Full-Stack Developer',
          period: '2025 – 2026',
          teamContext: 'Solo R&D and practical desktop tooling',
          scale: 'Native desktop shell + edge backend on Cloudflare Workers & D1',
          description:
            'A suite of native desktop applications — from a real-time multimodal AI video-call prototype to an educational gatekeeper with cloud task orchestration and local screen locking.',
          architecturalHighlight:
            'Lightweight native shell (Tauri v2 + Rust / WPF) paired with low-latency Gemini Live API and Cloudflare Workers & D1.',
          techStack: [
            'Tauri v2',
            'Rust',
            'React',
            'Gemini Multimodal Live API',
            'Cloudflare Workers & D1',
            'Python',
          ],
          externalLinks: [
            {
              label: 'Repo: quest-lock-gate',
              url: 'https://github.com/tomas-kansky/quest-lock-gate',
            },
          ],
          detail: {
            seoTitle: 'Case Study: Desktop AI & Educational Apps | Tomáš Kanský',
            seoDescription:
              'Native desktop tooling built with Tauri v2, Rust, React, Gemini Multimodal Live API, and Cloudflare Workers & D1 (including open-source quest-lock-gate).',
            challenge:
              'Deliver responsive native apps for two distinct use cases: low-latency bidirectional multimodal AI interaction and a controlled study gatekeeper with remote task control.',
            constraints: [
              'Low memory footprint on Windows without bloated Electron runtimes',
              'Tamper-resistant kiosk behavior with simple LAN / mobile management',
            ],
            decisions: [
              'Chose Tauri v2 + Rust (and WPF / Windows Service for the kiosk) for lean OS integration',
              'Used Cloudflare Workers & D1 for inexpensive, globally fast task/state APIs',
              'Connected directly to Gemini Multimodal Live API streams for minimal latency',
            ],
            architecture:
              'The native desktop client handles OS-level hooks (audio/video/kiosk lock) and talks either to Gemini Multimodal Live API or to a REST edge backend on Cloudflare Workers backed by D1.',
            outcomes: [
              'Working real-time multimodal AI video-call prototype',
              'Public open-source repository quest-lock-gate on GitHub',
              'Validated low-cost edge backend pattern on Cloudflare Workers & D1',
            ],
          },
        },
        {
          id: 'zdrave-packy',
          slug: 'zdrave-packy',
          index: '06',
          category: 'web',
          categoryLabel: 'Web & E-commerce',
          title: 'Zdravé Packy – Client Website & Technical SEO',
          role: 'Web Developer & Consultant',
          period: '2025 – 2026',
          teamContext: 'Direct B2B delivery for a veterinary physiotherapy clinic',
          scale: 'Production client website on Cloudflare edge with technical SEO',
          description:
            'Design, build, and deployment of a fast web presence for a specialized veterinary physiotherapy practice, emphasizing mobile clarity, local SEO, and verified search indexing.',
          architecturalHighlight:
            'Type-safe React + TypeScript served from Cloudflare edge with semantic HTML5 and technical SEO.',
          techStack: [
            'React',
            'TypeScript',
            'Technical SEO',
            'Google Search Console',
          ],
          externalLinks: [
            { label: 'Visit zdravepacky.cz', url: 'https://zdravepacky.cz' },
          ],
          detail: {
            seoTitle: 'Case Study: Zdravé Packy Web & SEO | Tomáš Kanský',
            seoDescription:
              'Design and build of zdravepacky.cz in React and TypeScript with focus on speed, mobile clarity, local SEO, and Google Search Console indexing.',
            challenge:
              'Build a trustworthy, fast-loading website for a specialized veterinary physiotherapy clinic so pet owners on mobile quickly find treatments and contact info.',
            constraints: [
              'Mobile-heavy local traffic requiring near-instant loading without heavy CMS plugins',
              'Clear semantic structure for local organic search discovery',
            ],
            decisions: [
              'Built a lean React + TypeScript bundle instead of a heavy page-builder CMS',
              'Added semantic HTML5, structured metadata, and Google Search Console verification',
              'Deployed on Cloudflare Workers with automatic HTTPS and low Czech latency',
            ],
            architecture:
              'Static SPA served globally from Cloudflare edge with managed DNS, SSL, clean metadata, and Search Console indexing.',
            outcomes: [
              'Fast, mobile-ready production site live at zdravepacky.cz',
              'Clear navigation path from treatment overview to booking contact',
              'Verified technical SEO setup in Google Search Console',
            ],
          },
        },
      ],
    },
    playground: {
      eyebrow: '03 — Playground & Live Demos',
      title: 'Independent builds proving speed and discipline in AI-assisted engineering',
      subtitle:
        'Alongside enterprise systems, I ship focused apps on independent subdomains. They are not toys — each demonstrates clean architecture, automated testing, UX craft, and rapid Cloudflare delivery.',
      demonstratesLabel: 'What it demonstrates',
      items: [
        {
          id: 'wordle',
          title: 'CZ Wordle (4-letter Czech word game)',
          status: 'live',
          statusLabel: 'Live online',
          subtitle: 'wordle.tomas-kansky.cz',
          description:
            'Modular web game supporting full Czech diacritics (A ≠ Á, R ≠ Ř, U ≠ Ů), a cleaned 4-letter dictionary (777 answers, 1,260 valid guesses), daily Prague-time challenges, and an AI-ready provider interface.',
          demonstrates: [
            'Pure domain logic in strict TypeScript backed by Vitest unit tests',
            'Two-pass duplicate evaluation and NFC normalization for Czech diacritics',
            'Separate Git repository deployed independently on Cloudflare Workers',
          ],
          techStack: ['React 19', 'TypeScript', 'Vitest', 'Cloudflare Workers'],
          liveUrl: 'https://wordle.tomas-kansky.cz',
          repoUrl: 'https://github.com/tomas-kansky/cz-wordle',
          embedUrl: 'https://wordle.tomas-kansky.cz',
          openLabel: 'Open wordle.tomas-kansky.cz',
          repoLabel: 'GitHub',
          embedToggleOpen: 'Play inline preview',
          embedToggleClose: 'Hide inline preview',
          embedDisclaimer:
            'Loaded lazily on click so it adds zero overhead to the main portfolio.',
        },
        {
          id: 'snow-drive',
          title: 'Drift Rally 3D (Snow Vehicle Physics)',
          status: 'live',
          statusLabel: 'Live online',
          subtitle: 'rally.tomas-kansky.cz',
          description:
            'Interactive 3D arcade rally on a snowy alpine mountain loop with real vehicle physics (AWD suspension, handbrake drifting, hillcrest jumps), an 8-gate time attack, directional compass, records, and free roam.',
          demonstrates: [
            'Real 3D physics via cannon-es (Heightfield, RaycastVehicle) decoupled from React UI',
            'Procedural alpine Three.js scene, tire tracks, snow spray FX, and dual cameras',
            '22 Vitest unit tests, safe ?embed=1 mode, and independent Cloudflare Worker deploy',
          ],
          techStack: ['React 19', 'TypeScript', 'Three.js', 'cannon-es', 'Vitest', 'Cloudflare Workers'],
          liveUrl: 'https://rally.tomas-kansky.cz',
          repoUrl: 'https://github.com/tomas-kansky/tomas-kansky-websites-drift-rally',
          embedUrl: 'https://rally.tomas-kansky.cz/?embed=1',
          openLabel: 'Open rally.tomas-kansky.cz',
          repoLabel: 'GitHub',
          embedToggleOpen: 'Drive inline 3D preview',
          embedToggleClose: 'Hide inline preview',
          embedDisclaimer:
            'Loaded lazily on click. Click inside the 3D scene to drive with WASD / Arrow keys and Space without scrolling the page.',
        },
      ],
    },
    techStack: {
      eyebrow: '04 — Technologies & Domains',
      title: 'Production-tested stack without fluff',
      subtitle:
        'Core platforms, languages, and infrastructure I use daily across banking CRM, integrations, AI agents, and web apps.',
      domains: [
        {
          key: 'salesforce',
          title: 'Salesforce Ecosystem',
          subtitle: 'Enterprise CRM architecture, custom platform development & Agentforce AI',
          items: [
            'Apex',
            'Lightning Web Components (LWC)',
            'SOQL',
            'Sales & Service Cloud',
            'Salesforce CPQ',
            'Conga & Logik.io',
            'Agentforce',
            'Data Cloud',
            'Omni-Channel',
            'Copado',
          ],
        },
        {
          key: 'ai',
          title: 'AI & Automation',
          subtitle: 'Agentic workflows, LLM orchestration & deterministic output validation',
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
            'REST / Apache Kafka',
          ],
        },
        {
          key: 'devops',
          title: 'DevOps & Tools',
          subtitle: 'Version control, automated release pipelines & testing',
          items: [
            'Git',
            'GitHub Actions',
            'Docker',
            'Linux (Ubuntu)',
            'CI/CD Pipelines',
            'Vitest',
            'VS Code',
          ],
        },
      ],
    },
    timeline: {
      eyebrow: '05 — Experience & Education',
      title: 'Dated career timeline, mentorship & verified credentials',
      subtitle:
        'Concrete roles since 2021 — from international CPQ consulting and post-acquisition migrations to banking telephony.',
      experienceHeading: 'Career Timeline',
      educationHeading: 'Certifications & Education',
      currentBadge: 'Present',
      degreeBadge: 'Education',
      certificationBadge: 'Certification',
      experiences: [
        {
          period: '05/2026 – Present',
          location: 'Prague / Remote',
          role: 'Senior Salesforce Developer',
          organization: 'Contractor (OSVČ) – Česká spořitelna via Team8',
          description:
            'Leading Salesforce-side implementation of next-generation banking telephony, Apache Kafka and MS Teams SDK integrations, agentic AI workflows, and CI/CD.',
          isCurrent: true,
          highlights: [
            'Apex/LWC engineering inside a regulated contact-center environment',
            'Managing GitHub Actions release pipelines and AI-assisted delivery routines',
          ],
        },
        {
          period: '01/2026 – Present',
          location: 'Brno',
          role: 'IT Coach / Mentor',
          organization: 'Czechitas',
          description:
            'Technical mentorship and training for women pivoting into IT — focusing on practical software engineering habits beyond syntax.',
          isCurrent: true,
          highlights: [
            'Teaching Java, C#, SQL, Salesforce, and practical AI tooling',
            'Coaching code readability, decomposition, and real-world delivery thinking',
          ],
        },
        {
          period: '04/2023 – 05/2026',
          location: 'Czechia (international team)',
          role: 'Salesforce Developer',
          organization: 'Keysight Technologies (formerly ESI Group)',
          description:
            '3+ years evolving CPQ, Sales Cloud, and Service Cloud. Played a pivotal role in migrating ESI Group’s Salesforce environment into Keysight after the acquisition.',
          highlights: [
            'Implemented and enhanced Salesforce CPQ alongside Salesforce Inc. consultants',
            'Delivered post-acquisition data, process, and integration migration',
          ],
        },
        {
          period: '2023 – Present',
          location: 'Czechia',
          role: 'Co-founder & Managing Director',
          organization: 'Advanthon s.r.o.',
          description:
            'Operating the AngryGains.cz sports nutrition brand and selected product/web ventures.',
          isCurrent: true,
          highlights: [
            'End-to-end D2C operations from supply chain to order automation',
            'Commercial ownership informing pragmatic software architecture decisions',
          ],
        },
        {
          period: '10/2021 – 03/2023',
          location: 'Brno',
          role: 'Salesforce Developer / Analyst',
          organization: 'CGI (client: Sodexo)',
          description:
            'Implemented Salesforce Sales Cloud, Salesforce CPQ, and related system integrations inside a lean consulting team.',
          highlights: [
            'Delivered quoting and CPQ workflows for international enterprise client Sodexo',
            'Requirements analysis and external system integration work',
          ],
        },
      ],
      education: [
        {
          institution: 'Salesforce',
          program: 'Salesforce Certified Agentforce Specialist',
          period: 'Issued 12/2025',
          type: 'certification',
          credentialId: 'ID: 7306096',
          credentialUrl: 'https://trailhead.salesforce.com/en/credentials/agentforcespecialist',
          verifyLabel: 'Official credential',
          note: 'Complemented by Agentblazer Legend 2025 & 2026',
        },
        {
          institution: 'ENGETO',
          program: 'ENGETO Java Academy',
          period: 'Issued 03/2026',
          type: 'certification',
          credentialId: 'ID: 2026_JB_125',
          credentialUrl:
            'https://engetofileserver.blob.core.windows.net/files/6691750522552586-certificate_2026_JB_125_Kansk%C3%BD.pdf',
          verifyLabel: 'Open PDF certificate',
        },
        {
          institution: 'Unicorn University',
          program: 'Business Administration & Management (Bc., 2023–2026)',
          type: 'degree',
          note: 'Economics, management, and commercial strategy (LinkedIn timeline: 06/2026)',
        },
        {
          institution: 'Unicorn University',
          program: 'Software Development (BSc. studies)',
          type: 'degree',
          note: 'Computer science foundation alongside full-time engineering',
        },
        {
          institution: 'Università degli Studi Niccolò Cusano (Rome)',
          program: 'Economics — Erasmus Exchange (2025)',
          period: '02/2025 – 06/2025',
          type: 'degree',
        },
      ],
    },
    proof: {
      eyebrow: 'Proof & Credentials',
      title: 'What collaborators say',
      testimonialLabel: 'Verified LinkedIn Recommendation',
      certificationsLabel: 'Public Certifications',
      testimonial: {
        quote:
          'I worked with Thomas on a marketing project focused on digital communication and online channels, including SEO optimization. He approaches his work in a practical, thoughtful way, quickly identifying what actually makes sense and delivers results. He is reliable, works independently, and brings genuine energy to the team.',
        author: 'Adéla Miturová',
        context: 'Digital strategy & SEO project (Unicorn University, 2025–2026)',
        sourceLabel: 'View recommendation on LinkedIn',
        sourceUrl: 'https://www.linkedin.com/in/tomas-kansky/',
      },
    },
    services: {
      eyebrow: 'B2B Services (ID 22202749)',
      title: 'How we can work together on your next system',
      subtitle:
        'Direct senior engineering without agency layers — whether strengthening a Salesforce team, automating operations with AI, or shipping a lean MVP.',
      backHome: 'Back to home',
      deliverablesLabel: 'Typical deliverables',
      scopeLabel: 'Typical engagement',
      processTitle: 'How engagements work',
      processSteps: [
        {
          number: '01',
          title: 'Free 20-minute intro call',
          text: 'Align on context, goals, and constraints to confirm whether my experience is the right fit.',
        },
        {
          number: '02',
          title: 'Architecture & scope proposal',
          text: 'Receive a concise plan covering technical approach, risks, timeline, and budget range.',
        },
        {
          number: '03',
          title: 'Iterative delivery with logs',
          text: 'Clean commits, PR reviews, documentation, and transparent reporting via daily Work Logs.',
        },
      ],
      packages: [
        {
          number: '01',
          title: 'Salesforce Architecture & Senior Development',
          idealFor: 'Banks, tech companies & enterprise CRM teams',
          description:
            'Design and delivery across Apex, LWC, Service & Sales Cloud, and CPQ — backed by post-acquisition migration, Apache Kafka / REST integration, and GitHub Actions experience.',
          deliverables: [
            'Apex, LWC & resilient integrations (REST, Kafka, MS Teams SDK)',
            'CPQ enhancements and org consolidation / migration support',
            'CI/CD release pipeline setup, optimization, and PR reviews',
          ],
          typicalScope: 'Ongoing B2B contract (T&M) or scoped work package',
        },
        {
          number: '02',
          title: 'AI Agents & Process Automation',
          idealFor: 'Teams bottlenecked by manual admin & internal ops',
          description:
            'Pragmatic AI workflows built with Gemini API, Agentforce, and MCP servers — pairing LLM extraction with deterministic validation for financial and operational accuracy.',
          deliverables: [
            'Structured LLM extraction pipelines (JSON/XML) with rule-based checks',
            'Automation in Google Apps Script, Cloudflare Workers, or custom APIs',
            'Team guardrails for AI-assisted development (rules, security, logging)',
          ],
          typicalScope: 'Fixed-scope MVP (2–6 weeks) or iterative retainer',
        },
        {
          number: '03',
          title: 'Web, Technical SEO & Advisory',
          idealFor: 'B2B brands, clinics & founders needing fast execution',
          description:
            'From technical advisory to fast, indexable websites and interactive demos built with React, TypeScript, and Cloudflare Workers.',
          deliverables: [
            'High-speed responsive web with technical SEO (sitemap, hreflang, schema)',
            'Cloudflare DNS, SSL, custom domain routing & Search Console setup',
            'Hands-on mentoring in Salesforce, Java/C#, and AI workflows',
          ],
          typicalScope: 'Fixed project or hourly advisory',
        },
      ],
      ctaHeading: 'Need senior capacity or a scoped automation sprint?',
      ctaText:
        'Send a brief summary below — I typically respond within 24 hours on business days.',
      ctaButton: 'Jump to inquiry form',
      photoAlt: 'Tomáš Kanský in a navy blazer — direct B2B collaboration',
    },
    contact: {
      eyebrow: '06 — Contact & Engagement',
      headline: 'Have a concrete brief or need senior Salesforce capacity?',
      subtext:
        'Reach out via the short inquiry form or email directly. I reply within 24 hours on business days.',
      photoAlt: 'Tomáš Kanský in a navy blazer',
      directContactNote: 'You speak directly with me — no account managers or agency layers.',
      primaryEmailCta: 'Send an Email',
      copyEmailLabel: 'Copy Email',
      copiedEmailLabel: 'Email Copied',
      engagementTitle: 'Engagement & Availability',
      engagementFacts: [
        { label: 'Engagement model', value: 'B2B (T&M contract / fixed scope)' },
        { label: 'Availability', value: 'Advisory & scoped sprints (start by agreement)' },
        { label: 'Rate', value: 'Scope & duration based (on request)' },
        { label: 'Location & TZ', value: 'Brno / Prague · Remote EU (CET)' },
        { label: 'Response SLA', value: 'Within 24h (business days)' },
      ],
      formTitle: 'Quick Inquiry',
      formSubtitle:
        'Builds a structured draft directly in your email client (no server-side form storage).',
      formNameLabel: 'Name & company',
      formNamePlaceholder: 'e.g. Jane Doe, Acme Ltd.',
      formEmailLabel: 'Your email',
      formEmailPlaceholder: 'jane@company.com',
      formTopicLabel: 'Topic',
      formTopics: [
        'Salesforce / CPQ',
        'AI & Automation',
        'Web / MVP',
        'Advisory / Mentoring',
      ],
      formMessageLabel: 'Short brief (goal, timeline, context)',
      formMessagePlaceholder:
        'Share a few lines about the challenge and your ideal start date...',
      formSubmitLabel: 'Open prepared email',
      formCopyBriefLabel: 'Copy brief text',
      formCopiedBriefLabel: 'Brief copied',
      formNote: 'No account or tracking cookies — opens directly in your email client.',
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
      footerTagline: 'Salesforce & AI Architecture · tomas-kansky.cz',
    },
  },
};
