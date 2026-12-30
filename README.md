# Tomáš Kanský – Osobní web & Portfolio (OSVČ)

Dvojjazyčné (CZ / EN) osobní portfolio a B2B prezentace pro **Tomáše Kanského** – Senior Salesforce vývojáře a AI architekta (OSVČ, IČO `22202749`).

## ✨ Hlavní funkce a architektura
- **Tech stack:** React 19, TypeScript (`strict`), Vite, Tailwind CSS v4, Lucide Icons, Cloudflare Workers Static Assets.
- **Vizuální styl:** *Swiss-Editorial Light & Obsidian* kontrast (`#F7F7F5` teplý papír, `#0E1014` tmavá galerie case studies, `#2563EB` kobaltový akcent, typografie `Space Grotesk` + `Inter` + `JetBrains Mono`).
- **Interaktivní Hero Canvas:** Vlastní 60fps HTML5 `<canvas>` (`InteractiveFieldCanvas`) reagující na kurzor myši a kliknutí.
- **Sdíletelné & indexovatelné routy (CZ / EN):**
  - `/` a `/en` — úvodní stránka, profil, důkazy/reference, Playground, tech stack, praxe a poptávkový formulář
  - `/sluzby` a `/en/services` — B2B služby, rozsah dodávek a průběh spolupráce
  - `/blog` a `/en/blog` (plus `/blog/:slug` a `/en/blog/:slug`) — technické články a poznámky z vývoje
  - `/projekty/:slug` a `/en/projects/:slug` — 6 samostatných case studies s SVG diagramy architektury, omezeními, rozhodnutími a výsledky
- **Playground / živé ukázky:** Samostatná sekce s napojením na `wordle.tomas-kansky.cz` a `rally.tomas-kansky.cz` (včetně lazy inline náhledů).
- **SEO & Strukturovaná data:** `robots.txt`, `sitemap.xml` (22 CZ/EN URL s `hreflang`), OpenGraph obrázek (`public/og-image.png`, `1200×630`), Twitter Card, `301` přesměrování `www` → apex a Schema.org `Person` JSON-LD (`IČO: 22202749`).

## 🚀 Lokální vývoj & Nasazení
- **Produkční doména:** https://tomas-kansky.cz (`www.tomas-kansky.cz` → 301 přesměrování na kanonický apex)

```bash
npm install
npm run dev            # vývojový server
npm run lint           # typová kontrola (tsc --noEmit)
npm run build          # produkční build do dist/
npm run deploy:dry-run # lokální kontrola Cloudflare Workers balíčku
npm run deploy         # build a nasazení na Cloudflare Workers
```

## 🤖 Agentic Design Framework & AI Skills

Před zahájením práce a pročtením projektu načti kontext a pravidla z centrálního repozitáře [Agentic Design Framework](https://github.com/tomas-kansky/agentic-design-framework) přes Git v konzoli.

Projektová pravidla a opakovatelné workflow pro AI agenty:
- [AGENTS.md](./AGENTS.md) — hlavní zdroj pravdy (OSVČ identita, architektura, CZ/EN & SEO invarianty, bezpečnost veřejného repozitáře)
- [GEMINI.md](./GEMINI.md) — odkazový vstup pro Gemini / Antigravity agenty
- [portfolio-content-case-study](./.agents/skills/portfolio-content-case-study/SKILL.md) — CZ/EN obsah, case studies, Playground a `sitemap.xml`
- [portfolio-design-system](./.agents/skills/portfolio-design-system/SKILL.md) — Swiss-Editorial design systém, Hero canvas a SPA routing
- [portfolio-media-assets](./.agents/skills/portfolio-media-assets/SKILL.md) — zpracování transparentních PNG portrétů do WebP a OpenGraph karta
- [portfolio-release-deploy](./.agents/skills/portfolio-release-deploy/SKILL.md) — build, Cloudflare Workers deploy, purge cache, CLI ověření a Work Log
