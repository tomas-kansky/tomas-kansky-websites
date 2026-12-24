---
name: portfolio-content-case-study
description: >-
  Guides adding or editing bilingual CZ/EN case studies, Playground live demos,
  services, timeline entries, testimonials, and sitemap entries in the
  tomas-kansky.cz portfolio. Use when modifying project content, activating a
  Playground app, or updating SEO metadata and hreflang URLs.
---

# Portfolio Content, Case Studies & Playground

Tento skill pokrývá synchronizované úpravy obsahu, přidávání case studies, aktivaci ukázek v Playgroundu a udržování CZ/EN + SEO konzistence na `tomas-kansky.cz`.

## 1. Copywriting a pozicování

- Prezentuj **Tomáše Kanského jako OSVČ** (`IČO: 22202749`). `Advanthon s.r.o.` uváděj pouze u `AngryGains` a v odpovídající položce timeline.
- Piš věcně a konkrétně — obecná tvrzení (*enterprise*, *scalable*, *robust*, *autonomous*) vždy podlož rolí, obdobím, velikostí týmu, omezeními, technickými rozhodnutími a výsledky.
- Zachovej přirozené anglické IT termíny v českém textu (`Salesforce`, `Agentforce`, `Apex`, `LWC`, `CPQ`, `API`, `CI/CD`, `LLM`, `RAG`, `MCP`).
- **Důvěrnost / NDA:** Neodkazuj na soukromé repozitáře rozbitým přímým odkazem. Pokud je repo soukromé (např. `agentic-design-framework`), použij `https://github.com/tomas-kansky` a případnou poznámku v `confidentialityNote`.
- **Indexová stabilita formuláře:** V `src/components/Contact.tsx` se aktivní téma drží přes `selectedTopicIdx` (číslo). Při změně `contact.formTopics` zachovej stejný počet a významové pořadí položek v `cs` i `en`.

## 2. Checklist: přidání nové Case Study (6 kroků)

1. **`src/types/portfolio.ts`** — přidej nový slug do union typu `DiagramSlug` (např. `'my-new-case-study'`).
2. **`src/context/RouterContext.tsx`** — přidej stejný slug do množiny `VALID_SLUGS`. Tím se automaticky zprovozní routy `/projekty/<slug>` a `/en/projects/<slug>`.
3. **`src/components/ProjectDiagram.tsx`** — doplň SVG architektonický diagram odpovídající novému `DiagramSlug`, aby kompilátor i stránka `CaseStudyPage` měly čistý vizuál bez placeholderů.
4. **`src/data/portfolioContent.ts`** — přidej plný objekt `ProjectItem` do `PORTFOLIO_CONTENT.cs.projects.items` **i** `PORTFOLIO_CONTENT.en.projects.items`:
   - Základ: `id`, `slug`, `index`, `category`, `categoryLabel`, `title`, `role`, `period`, `teamContext`, `scale`, `description`, `architecturalHighlight`, `techStack`.
   - Volitelné: `confidentialityNote`, `externalLinks` (každý externí odkaz ověř, že vrací `200 OK`).
   - `detail`: `seoTitle`, `seoDescription`, `challenge`, `constraints`, `decisions`, `architecture`, `outcomes`.
5. **`public/sitemap.xml`** — přidej oba `<url>` bloky (`/projekty/<slug>` i `/en/projects/<slug>`) se vzájemnými `<xhtml:link rel="alternate" hreflang="cs" | "en" | "x-default">` a aktualizuj `<lastmod>` na dnešní datum (`YYYY-MM-DD`).
6. **Validace** — spusť `npm run lint` (`tsc --noEmit`) a `npm run build`. Ověř, že TypeScript hlásí 0 chyb a `dist/` se vygeneruje čistě.

## 3. Checklist: aktivace položky v Playgroundu

Typickým scénářem je přepnutí projektu ze stavu `'upcoming'` na `'live'` (např. `snow-drive` na subdoméně `rally.tomas-kansky.cz`).

1. **`src/types/portfolio.ts`** — pokud přidáváš novou hru/ukázku, rozšiř `PlaygroundItem['id']`.
2. **`src/data/portfolioContent.ts`** — aktualizuj **obě** jazykové verze (`cs` i `en`):
   - Nastav `status: 'live'` a odpovídající `statusLabel`.
   - Doplň `liveUrl`, případně `repoUrl` (pouze pokud je veřejné) a `embedUrl` (pouze pokud cílový server dovoluje vložení do `<iframe>`).
   - Vyplň labely tlačítek: `openLabel`, `repoLabel`, `embedToggleOpen`, `embedToggleClose`, `embedDisclaimer`.
   - V `demonstrates` jasně vysvětli inženýrskou hodnotu ukázky (technologie, architektura, AI-assisted vývoj), aby nepůsobila jako náhodná hra vedle B2B portfolia.
3. **Ověř hlavičky embedované subdomény** (CLI):
   ```powershell
   curl.exe -sS -I https://subdomena.tomas-kansky.cz/
   ```
   Zkontroluj `200 OK` a že hlavičky `X-Frame-Options` nebo `Content-Security-Policy: frame-ancestors` neblokují `https://tomas-kansky.cz`.
4. **Build check:** `npm run lint; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; npm run build`.

## 4. Aktualizace Služeb, Timeline a Referencí

- Upravuj vždy souběžně `PORTFOLIO_CONTENT.cs` i `PORTFOLIO_CONTENT.en`.
- U certifikací v `timeline.education` uváděj reálné `credentialId`, ověřený `credentialUrl` a datum.
- U `proof.testimonial` zachovej přímý odkaz na zdroj (`sourceUrl`) a kontext spolupráce.
- Při úpravě meta description/title pro `/sluzby` a `/en/services` zkontroluj `servicesMeta` v `src/data/portfolioContent.ts` — `LanguageContext.tsx` je dynamicky propíše do `<head>`.
