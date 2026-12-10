# Tomáš Kanský – Osobní web & Portfolio

Moderní dvojjazyčné (CZ / EN) osobní portfolio pro **Tomáše Kanského** – Senior Salesforce Developera, AI Systems Architecta a IT podnikatele.

## ✨ Hlavní funkce a architektura
- **Tech stack:** React 19, TypeScript (`strict`), Vite, Tailwind CSS v4, Lucide Icons.
- **Vizuální styl:** Minimalistický *Engineering Executive* dark mode (`#0B0F19`, `#F8FAFC`, `#38BDF8`, `#1E293B`).
- **Dvojjazyčnost (CZ / EN):** Plně typovaný obsahový slovník s okamžitým přepínáním jazyků v navigaci (`?lang=en` / `localStorage`) včetně dynamické aktualizace `<html lang>` a SEO meta tagů.
- **Interaktivní sekce projektů:** Filtrování podle kategorií (`Enterprise & Salesforce`, `AI & Automatizace`, `Web & E-commerce`) a detailní modální okno pro každý projekt.
- **SEO & Strukturovaná data:** OpenGraph, Twitter Card a Schema.org `Person` JSON-LD.

## 🚀 Lokální vývoj & Nasazení
- **Živá verze (Cloudflare Workers):** https://tomas-kansky-websites.tomas-kansky.workers.dev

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
