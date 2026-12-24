---
name: portfolio-design-system
description: >-
  Documents the Swiss-Editorial Light & Obsidian design system, color and
  typography tokens, portrait surface contrast rules, InteractiveFieldCanvas
  Hero behavior, and SPA routing conventions for tomas-kansky.cz. Use when
  building or modifying React components, layouts, styles, animations, or
  navigation.
---

# Portfolio Design System & UI Conventions

Tento skill chrání vizuální konzistenci webu `tomas-kansky.cz`, aby zůstal osobitý, čistý a nesklouzl k generickému AI designu.

## 1. Paleta a typografie (`src/index.css`)

- **Teplý papír (základní světlé sekce):**
  - Pozadí stránky: `#F7F7F5` (`--color-paper`)
  - Povrch karet: `#FFFFFF` (`--color-surface`)
  - Jemné oddělovače / rámečky: `#E4E4DE` (`--color-hairline`)
  - Hlavní inkoust: `#111215` (`--color-ink`)
  - Sekundární text: `#525866` (`--color-ink-secondary`)
  - Tlumený text / labely: `#787F8E` (`--color-ink-muted`)
- **Obsidian (kontrastní galerie projektů a zvýrazněné karty):**
  - Pozadí sekce: `#0E1014` (`--color-obsidian`)
  - Karty: `#151820` (`--color-obsidian-card`)
- **Akcent:**
  - Kobaltová modrá: `#2563EB` (`--color-cobalt`), hover `#1D4ED8` (`--color-cobalt-hover`)
- **Fonty:**
  - Nadpisy: `Space Grotesk` (`font-display`)
  - Tělo textu: `Inter` (`font-sans`)
  - Kód, štítky, metadata, IČO: `JetBrains Mono` (`font-mono`)

## 2. Anti-cliché pravidla a kontrast

- Zachovej střídání světlých sekcí (`Hero`, `About`, `Playground`, `ProofSection`, `Timeline`, `Contact`) a tmavé galerie projektů (`Projects`).
- **Nikdy** nepřidávej procentuální/hvězdičkové progress bary pro technologie ani tmavé neonové „glow“ rámečky.
- **Kontrast portrétů:** Studiové fotografie (`public/images/tomas-*.webp`) mají tmavé oblečení (tmavě modré sako, tmavá košile). Vždy je umisťuj na světlé warm-stone pozadí (např. `bg-gradient-to-b from-[#FFFFFF] to-[#ECECE6]` nebo `bg-gradient-to-r from-[#FFFFFF] to-[#ECECE6]`), nikdy přímo na `#0E1014`.
- V obrázkových kartách používej `width` a `height` odpovídající skutečným pixelům WebP souboru (prevence CLS). Hlavní portrét v `Hero` má `loading="eager"` a `fetchPriority="high"`, pod čárou `loading="lazy"`.

## 3. Hero `<canvas>` (`src/components/InteractiveFieldCanvas.tsx`)

- Zachovej výkonnostní cíl ~60 fps a respektování `prefers-reduced-motion: reduce`.
- **Hint k interakci:** Neumisťuj trvalé textové nápovědy typu „Pohybuj myší · Klikni…“ do patičky nebo pod titulek Hero sekce. Nenápadná bublina „Klikni pro kinetickou vlnu“ / „Click for kinetic wave“ se zobrazuje až po `1400 ms` nečinného najetí kurzoru v interaktivní zóně a po prvním kliknutí zmizí.

## 4. Navigace a SPA routing

- Interní odkazy **nikdy** nenechávej jako holé `<a href>` s plným reloadem stránky. Vždy používej `useRouter()`:
  - `navigate(getHomePath(language))` / `navigate(getServicesPath(language))` / `navigate(getProjectPath(slug, language))`
  - `navigateToSection(sectionId)` pro hladký scroll do sekce z libovolné podstránky.
  - `switchLanguage(nextLang)` pro změnu jazyka (automaticky změní URL mezi CZ a EN variantou).
- Zachovej sémantické HTML5 tagy (`<header>`, `<main>`, `<section aria-labelledby="...">`, `<footer>`, `<figure>` + `<figcaption>`) a `skipToContent` odkaz z `content.a11y`.
- Odkazy na externí stránky musí mít `target="_blank" rel="noopener noreferrer"`.

## 5. Ověření po úpravách UI

- Spusť `npm run lint` a `npm run build` pro kontrolu TypeScriptu a Tailwind v4 kompilace.
- Nespouštěj automaticky browser subagenta ani nepořizuj screenshoty, pokud o to uživatel explicitně nepožádá.
