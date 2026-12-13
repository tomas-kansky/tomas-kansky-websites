# Tomáš Kanský – Osobní web & Portfolio (OSVČ)

Moderní dvojjazyčné (CZ / EN) osobní portfolio pro **Tomáše Kanského** – Senior Salesforce Developera, AI Systems Architecta a nezávislého IT kontraktora (OSVČ, IČO `22202749`).

## ✨ Hlavní funkce a architektura
- **Tech stack:** React 19, TypeScript (`strict`), Vite, Tailwind CSS v4, Lucide Icons, Cloudflare Workers Static Assets.
- **Vizuální styl:** *Swiss-Editorial Light & Obsidian* kontrast (`#F7F7F5` teplý architektonický papír, `#0E1014` tmavá galerie projektů, `#2563EB` kobaltový akcent, typografie `Space Grotesk` + `Inter` + `JetBrains Mono`).
- **Interaktivní Hero Canvas:** Vlastní 60fps HTML5 `<canvas>` (`InteractiveFieldCanvas`) reagující na pohyb kurzoru a kliknutí (pružinová fyzika, magnetické proudění a kinetické vlny).
- **Dvojjazyčnost (CZ / EN):** Plně typovaný obsahový slovník s přepínačem v navigaci (`?lang=en` / `localStorage`) včetně dynamické aktualizace `<html lang>` a SEO meta tagů.
- **Interaktivní sekce projektů:** Filtrování podle kategorií (`Enterprise & Salesforce`, `AI & Automatizace`, `Web & E-commerce`) a detailní modální okno pro každý projekt.
- **SEO & Strukturovaná data:** `robots.txt`, `sitemap.xml` (`hreflang` CZ/EN), OpenGraph, Twitter Card, `301` přesměrování `www` → apex a Schema.org `Person` JSON-LD pro fyzickou osobu (`IČO: 22202749`).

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

## 🤖 Agentic Design Framework

Před zahájením práce a pročtením projektu načti kontext a pravidla z centrálního repozitáře [Agentic Design Framework](https://github.com/tomas-kansky/agentic-design-framework) přes Git v konzoli.
