import type { BlogContent, Language } from '../types/portfolio';

export const BLOG_CONTENT: Record<Language, BlogContent> = {
  cs: {
    meta: {
      title: 'Blog | Tomáš Kanský — Salesforce, AI workflow a webová architektura',
      description:
        'Praktické zápisky z vývoje: Salesforce architektura, AI agentní workflow, Cloudflare Workers, SEO a rozhodnutí za reálnými projekty na tomas-kansky.cz.',
    },
    eyebrow: 'Blog & poznámky',
    title: 'Praktické zápisky z vývoje a architektury',
    subtitle:
      'Krátké technické články k tomu, jak stavím projekty na tomas-kansky.cz, jak řídím AI coding agenty napříč repozitáři a jaká architektonická rozhodnutí dělám v praxi.',
    backHome: 'Zpět na úvod',
    backToBlog: 'Zpět na všechny články',
    readMoreLabel: 'Číst článek',
    copyLinkLabel: 'Kopírovat odkaz',
    linkCopiedLabel: 'Odkaz zkopírován',
    prevPostLabel: 'Předchozí článek',
    nextPostLabel: 'Další článek',
    emptyState: 'V této kategorii zatím není žádný publikovaný článek.',
    authorRole: 'Senior Salesforce Developer & AI Systems Architect (OSVČ)',
    authorBio:
      'Navrhuji CRM integrace, AI agentní workflow a rychlé webové prezentace na Cloudflare Workers. Píšu hlavně o řešeních, která jsem sám stavěl a ověřil v provozu.',
    ctaHeading: 'Řešíte podobnou architekturu nebo automatizaci?',
    ctaText:
      'Napište mi kontext projektu — rád nezávazně proberu technické varianty, rizika i realistický postup.',
    ctaButton: 'Napsat zprávu',
    allFilterLabel: 'Vše',
    posts: [
      {
        slug: 'proc-subdomeny-misto-podstranek-pro-playground',
        category: 'architecture',
        categoryLabel: 'Web & Cloud',
        publishedAt: '2026-12-30',
        publishedLabel: '30. 12. 2026',
        readingTime: '4 min čtení',
        title: 'Subdomény vs. podstránky: proč CZ Wordle a Drift Rally neběží pod /wordle a /rally',
        excerpt:
          'U hlavního portfolia provozuji dvě interaktivní hry jako samostatné subdomény. Tady je konkrétní srovnání, jak by převod na podcesty fungoval na Cloudflare Workers — a proč jsem si nakonec vybral subdomény.',
        seoTitle: 'Subdomény vs. podstránky na Cloudflare Workers | Tomáš Kanský',
        seoDescription:
          'Praktické srovnání subdomén a podstránek na Cloudflare Workers pro portfolio s oddělenými webovými hrami: SEO, Workers Routes, localStorage izolace a B2B pozicování.',
        tags: ['Cloudflare Workers', 'DNS', 'SEO', 'Vite', 'Architektura'],
        blocks: [
          {
            type: 'paragraph',
            text: 'Kromě hlavního webu tomas-kansky.cz provozuji v sekci Playground dvě samostatné prohlížečové hry: CZ Wordle (wordle.tomas-kansky.cz) a Drift Rally 3D (rally.tomas-kansky.cz). Oba projekty žijí ve vlastních GitHub repozitářích a běží jako oddělené Cloudflare Workers Static Assets.',
          },
          {
            type: 'paragraph',
            text: 'Při úklidu struktury webu padla logická otázka: nebylo by lepší převést je na podstránky tomas-kansky.cz/wordle a tomas-kansky.cz/rally? Technicky to jde i bez slučování repozitářů, ale v praxi záleží na tom, čeho chcete dosáhnout.',
          },
          {
            type: 'heading',
            text: 'Jak by převod technicky fungoval na Cloudflare',
          },
          {
            type: 'list',
            items: [
              'Na zóně tomas-kansky.cz by se nastavily Workers Routes (tomas-kansky.cz/wordle* a tomas-kansky.cz/rally*) směřující na existující Workery místo custom_domain: true.',
              'V obou Vite aplikacích by bylo nutné změnit base z kořene / na /wordle/ a /rally/, protože dnes obě načítají skripty i styly z /assets/... a ikonu z /favicon.svg.',
              'Bylo by potřeba upravit canonical a og:url tagy, ošetřit trailing slashe a nastavit 301 přesměrování ze starých subdomén, aby nevznikly rozbité odkazy.',
              'V hlavním webu by se musel hlídat SPA fallback (not_found_handling: "single-page-application"), aby si chybnou cestu nepřevzal klientský router.',
            ],
          },
          {
            type: 'heading',
            text: 'Kde podstránky dávají smysl',
          },
          {
            type: 'list',
            items: [
              'Sdílená SEO autorita — vyhledávače berou subdomény částečně jako oddělené weby, zatímco podstránky dědí autoritu hlavní domény a jsou v jedné sitemapě.',
              'Jednotný origin — snadné sdílení localStorage a cookies mezi hlavním webem a podprojektem (např. volba jazyka nebo přihlášení).',
              'Ucelenější URL struktura pro obsah, který je skutečně součástí jedné značky (například tento blog na /blog).',
            ],
          },
          {
            type: 'heading',
            text: 'Proč pro hry zůstávají subdomény',
          },
          {
            type: 'list',
            items: [
              'Čisté B2B pozicování — hlavní web prezentuje služby kolem Salesforce a AI architektury. Herní obsah se nemá míchat mezi hlavní stránky a case studies.',
              'Origin izolace — každá hra má vlastní localStorage, cache, hlavičky i nasazení. Přechodem na tomas-kansky.cz/wordle/ by se hráčům jednorázově ztratily uložené statistiky a rekordy.',
              'Nulová režie mezi repozitáři — každé repo si vystačí s jednoduchým wrangler.jsonc a nezná routování hlavního webu.',
            ],
          },
          {
            type: 'callout',
            title: 'Pravidlo, kterým se řídím',
            text: 'Obsah, který rozšiřuje hlavní téma a autoritu webu (služby, case studies, blog), patří na podstránky pod hlavní doménou. Nezávislé experimenty a aplikace s vlastním životním cyklem patří na subdomény.',
          },
        ],
      },
      {
        slug: 'agentic-design-framework-pravidla-pro-ai-agenty',
        category: 'ai',
        categoryLabel: 'AI & Workflow',
        publishedAt: '2026-12-24',
        publishedLabel: '24. 12. 2026',
        readingTime: '5 min čtení',
        title: 'Jak udržet pořádek při vývoji s AI agenty napříč více repozitáři',
        excerpt:
          'Bez jasných hranic začnou AI coding agenti rychle rozbíjet styl kódu, commit zprávy i bezpečnostní hygienu. Tady je lehká struktura pravidel a projektových skills, kterou používám na tomas-kansky.cz.',
        seoTitle: 'AGENTS.md a projektové skills pro AI coding agenty | Tomáš Kanský',
        seoDescription:
          'Jak nastavit AGENTS.md, tenký GEMINI.md, modulární .agents/skills/ a inkrementální work logy pro čistou a bezpečnou práci s AI agenty ve veřejných repozitářích.',
        tags: ['AI Agents', 'AGENTS.md', 'Skills', 'Git Workflow', 'Bezpečnost'],
        blocks: [
          {
            type: 'paragraph',
            text: 'Jakmile vyvíjíte více projektů paralelně s pomocí AI agentů, rychle narazíte na stejný problém: každá nová konverzace začíná bez kontextu. Agent pak snadno přepíše existující design systém, zapomene na druhou jazykovou verzi nebo při nasazení přeskočí vymazání cache.',
          },
          {
            type: 'paragraph',
            text: 'Místo dlouhých promptů na začátku každého chatu jsem si přímo v repozitáři tohoto webu vytvořil kompaktní sadu instrukcí a čtyř úzce zaměřených skills.',
          },
          {
            type: 'heading',
            text: 'Struktura, která nezatěžuje kontext',
          },
          {
            type: 'code',
            label: 'Struktura v kořeni repozitáře',
            code: `AGENTS.md                                        # Jediný zdroj pravdy (~6 KB)
GEMINI.md                                        # Tenký ukazatel bez duplikací
.agents/skills/
  portfolio-content-case-study/SKILL.md          # CZ/EN obsah, case studies, sitemap
  portfolio-design-system/SKILL.md               # Barvy, fonty, kontrast portrétů, SPA routing
  portfolio-media-assets/SKILL.md                # Převod PNG -> WebP, OG karta 1200x630
  portfolio-release-deploy/SKILL.md              # Build, deploy, purge cache, work log`,
          },
          {
            type: 'heading',
            text: 'Čtyři zásady, které se osvědčily nejvíc',
          },
          {
            type: 'list',
            items: [
              'Progressive disclosure: vždy načtený je jen krátký AGENTS.md se základními invarianty. Podrobný postup (např. jak oříznout transparentní portrét v Pillow) si agent načte teprve ve chvíli, kdy daný úkol řeší.',
              'Žádné duplikování pravidel: GEMINI.md pouze odkazuje na AGENTS.md a složku skills, takže se změny nemusí udržovat na dvou místech.',
              'Hygiena veřejného repozitáře: v pravidlech je explicitní zákaz commitovat ID účtu či zóny Cloudflare, osobní e-maily, .env soubory i lokální uživatelské cesty.',
              'Auditovatelné záznamy: každý pracovní blok končí krátkým zápisem do denního souboru work-logs/YYYY-MM-DD.md (zásada jeden soubor na den, jen inkrementální doplňování) a Conventional Commitem.',
            ],
          },
          {
            type: 'callout',
            title: 'Praktický přínos',
            text: 'Agent se nemusí ptát na věci, které už v projektu platí — pohlídá 100% paritu češtiny a angličtiny, přidá reciproční hreflang pravidla do sitemap.xml a po nasazení na Cloudflare Workers rovnou vyčistí edge cache a ověří HTTP hlavičky.',
          },
        ],
      },
    ],
  },
  en: {
    meta: {
      title: 'Blog | Tomáš Kanský — Salesforce, AI Workflows & Web Architecture',
      description:
        'Practical engineering notes covering Salesforce architecture, AI agent workflows, Cloudflare Workers, SEO, and real decisions behind tomas-kansky.cz.',
    },
    eyebrow: 'Blog & Notes',
    title: 'Practical Engineering & Architecture Notes',
    subtitle:
      'Focused write-ups on how tomas-kansky.cz is built, how I keep AI coding agents consistent across repositories, and the trade-offs behind real production decisions.',
    backHome: 'Back to home',
    backToBlog: 'Back to all posts',
    readMoreLabel: 'Read article',
    copyLinkLabel: 'Copy link',
    linkCopiedLabel: 'Link copied',
    prevPostLabel: 'Previous post',
    nextPostLabel: 'Next post',
    emptyState: 'No published articles in this category yet.',
    authorRole: 'Senior Salesforce Developer & AI Systems Architect (Independent)',
    authorBio:
      'I build CRM integrations, AI agent workflows, and fast Cloudflare Workers websites. I write mostly about patterns I have shipped and verified in production.',
    ctaHeading: 'Working on a similar architecture or automation?',
    ctaText:
      'Share a brief outline — I am happy to discuss technical options, risks, and a realistic delivery plan.',
    ctaButton: 'Get in touch',
    allFilterLabel: 'All',
    posts: [
      {
        slug: 'proc-subdomeny-misto-podstranek-pro-playground',
        category: 'architecture',
        categoryLabel: 'Web & Cloud',
        publishedAt: '2026-12-30',
        publishedLabel: 'Dec 30, 2026',
        readingTime: '4 min read',
        title: 'Subdomains vs. Subpaths: Why CZ Wordle and Drift Rally Don’t Live Under /wordle and /rally',
        excerpt:
          'Alongside the main portfolio, two interactive browser games run on their own subdomains. Here is how moving them to subpaths would work on Cloudflare Workers — and why I kept them separate.',
        seoTitle: 'Subdomains vs. Subpaths on Cloudflare Workers | Tomáš Kanský',
        seoDescription:
          'Practical trade-offs between subdomains and subpaths on Cloudflare Workers for a portfolio hosting independent browser games: SEO, Workers Routes, localStorage isolation, and B2B positioning.',
        tags: ['Cloudflare Workers', 'DNS', 'SEO', 'Vite', 'Architecture'],
        blocks: [
          {
            type: 'paragraph',
            text: 'Alongside tomas-kansky.cz, the Playground section links to two standalone browser games: CZ Wordle (wordle.tomas-kansky.cz) and Drift Rally 3D (rally.tomas-kansky.cz). Each project lives in its own GitHub repository and deploys as an independent Cloudflare Workers Static Assets service.',
          },
          {
            type: 'paragraph',
            text: 'An obvious question came up: would it be better to serve them as subpaths like tomas-kansky.cz/wordle and tomas-kansky.cz/rally? Technically yes, even without merging repositories — but the real answer comes down to trade-offs.',
          },
          {
            type: 'heading',
            text: 'How a subpath migration works on Cloudflare',
          },
          {
            type: 'list',
            items: [
              'Configure Workers Routes on the tomas-kansky.cz zone (tomas-kansky.cz/wordle* and tomas-kansky.cz/rally*) targeting the existing Workers instead of custom_domain: true.',
              'Update Vite base from / to /wordle/ and /rally/ in both games, since both currently serve scripts, styles, and favicon.svg from the root.',
              'Update canonical and og:url metadata, handle trailing slashes, and add 301 redirects from the old subdomains.',
              'Guard against colliding with the main site SPA fallback (not_found_handling: "single-page-application").',
            ],
          },
          {
            type: 'heading',
            text: 'Where subpaths win',
          },
          {
            type: 'list',
            items: [
              'Shared SEO authority — search engines can treat subdomains somewhat separately, whereas subpaths inherit the apex domain authority and live in a single sitemap.',
              'Shared browser origin — easy sharing of localStorage and cookies across sections (for example, language preferences or auth).',
              'Cleaner content URLs for sections that genuinely belong to the core brand (like this blog under /en/blog).',
            ],
          },
          {
            type: 'heading',
            text: 'Why the games stay on subdomains',
          },
          {
            type: 'list',
            items: [
              'Clear B2B positioning — the primary site sells Salesforce and AI architecture expertise. Game content should not blur the main site topic.',
              'Origin isolation — each game keeps its own localStorage, cache, headers, and deployment cycle. Switching origins would immediately wipe existing players’ Wordle streaks and Drift Rally records.',
              'Zero cross-repo coupling — each repository ships with a minimal wrangler.jsonc and zero awareness of the main site router.',
            ],
          },
          {
            type: 'callout',
            title: 'The rule of thumb I follow',
            text: 'Content that reinforces the core topic and authority of the site (services, case studies, blog) belongs on subpaths under the apex domain. Independent experiments with their own lifecycle stay on subdomains.',
          },
        ],
      },
      {
        slug: 'agentic-design-framework-pravidla-pro-ai-agenty',
        category: 'ai',
        categoryLabel: 'AI & Workflow',
        publishedAt: '2026-12-24',
        publishedLabel: 'Dec 24, 2026',
        readingTime: '5 min read',
        title: 'Keeping Multi-Repo AI Agent Workflows Consistent Without Rule Bloat',
        excerpt:
          'Without clear boundaries, AI coding agents drift quickly on styling, commit conventions, and security hygiene. Here is the lightweight AGENTS.md and skills layout powering this repository.',
        seoTitle: 'AGENTS.md and Workspace Skills for AI Coding Agents | Tomáš Kanský',
        seoDescription:
          'How to structure AGENTS.md, a thin GEMINI.md pointer, modular .agents/skills/ runbooks, and incremental work logs for safe multi-repo AI development.',
        tags: ['AI Agents', 'AGENTS.md', 'Skills', 'Git Workflow', 'Security'],
        blocks: [
          {
            type: 'paragraph',
            text: 'When running AI coding agents across several repositories in parallel, the same failure mode shows up immediately: every new chat starts cold. An agent can easily override an existing design system, forget the second language branch, or deploy updated assets without purging edge cache.',
          },
          {
            type: 'paragraph',
            text: 'Instead of pasting long instructions into every prompt, this repository keeps a compact rule file plus four focused workspace skills right alongside the source code.',
          },
          {
            type: 'heading',
            text: 'A layout that respects the context window',
          },
          {
            type: 'code',
            label: 'Repository root layout',
            code: `AGENTS.md                                        # Single source of truth (~6 KB)
GEMINI.md                                        # Thin pointer, no duplication
.agents/skills/
  portfolio-content-case-study/SKILL.md          # CZ/EN copy, case studies, sitemap
  portfolio-design-system/SKILL.md               # Tokens, portrait contrast, SPA routing
  portfolio-media-assets/SKILL.md                # PNG -> WebP portraits, 1200x630 OG card
  portfolio-release-deploy/SKILL.md              # Build, deploy, cache purge, work logs`,
          },
          {
            type: 'heading',
            text: 'Four practices that paid off immediately',
          },
          {
            type: 'list',
            items: [
              'Progressive disclosure: only the short AGENTS.md invariants are always loaded. Detailed runbooks (like Pillow alpha-mask cropping) are read only when the task calls for them.',
              'Zero rule duplication: GEMINI.md simply points to AGENTS.md and .agents/skills/, so updates stay in one place.',
              'Public-repo hygiene: explicit bans prevent committing Cloudflare account/zone IDs, personal emails, .env files, or local machine paths.',
              'Auditable work history: every engineering block appends incrementally to work-logs/YYYY-MM-DD.md (one file per day, never overwriting prior blocks) with Conventional Commits.',
            ],
          },
          {
            type: 'callout',
            title: 'Practical outcome',
            text: 'Agents stop guessing repository conventions — they preserve CZ/EN parity, maintain reciprocal hreflang links in sitemap.xml, purge Cloudflare edge cache after overwriting same-named assets, and verify HTTP headers before wrapping up.',
          },
        ],
      },
    ],
  },
};
