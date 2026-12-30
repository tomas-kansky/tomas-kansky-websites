# Agent Guidelines — tomas-kansky.cz

Před zahájením práce a pročtením celého projektu načti kontext, globální pravidla a metodiku z centrálního repozitáře [Agentic Design Framework](https://github.com/tomas-kansky/agentic-design-framework) přes Git v konzoli (např. ověř lokální přítomnost v workspace nebo stáhni pomocí `git clone --depth 1 https://github.com/tomas-kansky/agentic-design-framework.git`).

---

## 1. Identita a pozicování webu

- Tento web prezentuje **Tomáše Kanského jako fyzickou osobu – OSVČ**, Senior Salesforce vývojáře a AI Systems Architecta:
  - **IČO:** `22202749`
  - **Sídlo:** `U Mlýnka 1072/6a, 664 91 Oslavany`
  - **Kontakt:** `info@tomas-kansky.cz`
  - **Produkční doména:** `https://tomas-kansky.cz` (`www.tomas-kansky.cz` → `301` přesměrování na kanonický apex)
- **Pravidlo pro `Advanthon s.r.o.`:** Společnost `Advanthon s.r.o.` se uvádí **výhradně** v kontextu projektu `AngryGains` a odpovídající položky v pracovní historii (timeline) — nikdy jako hlavní identita webu, hlavička nebo fakturační patička.

---

## 2. Architektura a mapa projektu

- **Stack:** React 19, TypeScript (`strict`), Vite, Tailwind CSS v4, Lucide Icons, Cloudflare Workers Static Assets (`wrangler.jsonc`, Worker `tomas-kansky-websites`).
- **Klíčové soubory:**
  - `src/types/portfolio.ts` — zdroj pravdy pro TypeScript typy (`DiagramSlug`, `NavTarget`, `ProjectItem`, `PlaygroundItem`, `PortfolioContent`).
  - `src/data/portfolioContent.ts` — kompletní dvojjazyčný obsah (`PORTFOLIO_CONTENT.cs` a `PORTFOLIO_CONTENT.en`).
  - `src/data/blogContent.ts` — dvojjazyčné články blogu (`BLOG_CONTENT.cs` a `BLOG_CONTENT.en`).
  - `src/context/RouterContext.tsx` — URL-synced klientský router (`VALID_SLUGS`, `parseRoute`, `buildPathForRoute`, `switchLanguage`, normalizace legacy `/?lang=en`).
  - `src/context/LanguageContext.tsx` — synchronizuje `<html lang>`, `title`, `meta[name="description"]`, `canonical`, `hreflang`, `og:*` a `twitter:*` tagy podle aktivní routy.
  - `src/index.css` — design tokeny *Swiss-Editorial Light & Obsidian* a typografie (`Space Grotesk`, `Inter`, `JetBrains Mono`).
  - `src/components/` — modulární sekce: `Navbar`, `Hero`, `InteractiveFieldCanvas`, `About`, `Projects`, `ProjectDiagram`, `Playground`, `TechStack`, `ProofSection`, `Timeline`, `Contact`, `SectionHeader`, `BrandIcons`.
  - `src/pages/CaseStudyPage.tsx` — sdíletelná stránka detailu projektu s SVG diagramem, omezeními, rozhodnutími a výsledky.
  - `src/pages/ServicesPage.tsx` — stránka B2B služeb, rozsahu dodávek a průběhu spolupráce.
  - `src/pages/BlogPage.tsx` a `src/pages/BlogPostPage.tsx` — přehled článků blogu a detail článku (`/blog`, `/en/blog`, `/blog/:slug`, `/en/blog/:slug`).
  - `public/` — `sitemap.xml` (22 CZ/EN URL s `hreflang`), `robots.txt`, `favicon.svg`, `og-image.png` (`1200×630`), `images/tomas-*.webp`.
  - `index.html` — statické meta tagy, Google Fonts a Schema.org `Person` JSON-LD.
  - `wrangler.jsonc` — konfigurace Cloudflare Workers Static Assets (`workers_dev: false`, `not_found_handling: "single-page-application"`, custom domains).

---

## 3. Neporušitelné invarianty projektu

1. **100% CZ/EN parita a URL-synced routing**
   - Každá změna textu, položky, projektu nebo štítku musí být provedena v **obou** větvích `PORTFOLIO_CONTENT.cs` a `PORTFOLIO_CONTENT.en`.
   - Zachovávej indexovou paritu u polí svázaných indexem (např. `contact.formTopics` — stav formuláře ukládá `selectedTopicIdx`, aby přepnutí jazyka nerozbilo výběr).
   - Veškeré routy jsou bez query parametrů: `/`, `/en`, `/sluzby`, `/en/services`, `/blog`, `/en/blog`, `/blog/:slug`, `/en/blog/:slug`, `/projekty/:slug`, `/en/projects/:slug`. Přepínání jazyka vždy mění URL přes `useRouter().switchLanguage`.
2. **Vizuální styl (Swiss-Editorial Light & Obsidian)**
   - Světlý základ (`#F7F7F5`, `#FFFFFF`, rámečky `#E4E4DE`), tmavá galerie projektů (`#0E1014`), kobaltový akcent (`#2563EB`).
   - Vyhýbej se generickému „AI dark neon“ vzhledu, přehnaným gradientům a nicneříkajícím procentuálním barům dovedností.
3. **Kontrast portrétů**
   - Všechny studiové fotografie Tomáše mají tmavé oblečení (`navy`/`black`) — musí vždy ležet na **světlých warm-stone plochách** (`#FFFFFF` → `#ECECE6`), nikdy přímo na tmavém `#0E1014`.
4. **Důvěrnost, NDA a věcnost**
   - Na soukromé repozitáře (např. `agentic-design-framework`) nevytvářej nefunkční přímé URL odkazy; odkazuj na profil `https://github.com/tomas-kansky` nebo na veřejně ověřené živé projekty.
   - Neprázdná marketingová klišé nahrazuj konkrétním kontextem: role, období, omezení, technická rozhodnutí a ověřitelné výsledky.
5. **Bezpečnost veřejného repozitáře**
   - Toto je **veřejný** GitHub repozitář. Nikdy necommituj `.env`, `.dev.vars`, API tokeny, hesla, Cloudflare `account_id`/`zone_id` do `wrangler.jsonc` či dokumentace, soukromé e-maily ani lokální uživatelské cesty.
6. **Workflow, ověřování a verzování**
   - Po úpravě kódu **nespouštěj** automatické browser/E2E testování ani screenshotování, pokud o to uživatel explicitně nepožádá.
   - Ověřuj přes `npm run lint` (`tsc --noEmit`), `npm run build` a po nasazení přes CLI HTTP hlavičky (`curl.exe -sS -I`).
   - Na Windows používej PowerShell 5.1 bezpečný zápis (`;` + kontrola `$LASTEXITCODE`, bez `&&`/`||`, a pro Python `py` místo holého `python`).
   - Commit zprávy musí dodržovat Conventional Commits (`<type>: <popisek>`).
   - Každý pracovní blok zapiš inkrementálně do denního logu `work-logs/YYYY-MM-DD.md` (zásada *one per day*, nikdy nepřepisovat starší bloky).

---

## 4. Projektové Skills (`.agents/skills/`)

Před zahájením odpovídající úlohy si načti příslušný `SKILL.md`:

| Skill | Cesta | Kdy použít |
| --- | --- | --- |
| `portfolio-content-case-study` | [`.agents/skills/portfolio-content-case-study/SKILL.md`](.agents/skills/portfolio-content-case-study/SKILL.md) | Přidání/úprava case study, Playground dema, služeb, timeline, referencí, CZ/EN textů a `sitemap.xml` |
| `portfolio-design-system` | [`.agents/skills/portfolio-design-system/SKILL.md`](.agents/skills/portfolio-design-system/SKILL.md) | Úpravy UI, barev, typografie, portrétních karet, Hero `<canvas>` animace, routingu a přístupnosti |
| `portfolio-media-assets` | [`.agents/skills/portfolio-media-assets/SKILL.md`](.agents/skills/portfolio-media-assets/SKILL.md) | Zpracování transparentních PNG portrétů do WebP a regenerace `public/og-image.png` (`1200×630`) |
| `portfolio-release-deploy` | [`.agents/skills/portfolio-release-deploy/SKILL.md`](.agents/skills/portfolio-release-deploy/SKILL.md) | Build, nasazení na Cloudflare Workers, purge cache, CLI verifikace, Work Log a Git push |
