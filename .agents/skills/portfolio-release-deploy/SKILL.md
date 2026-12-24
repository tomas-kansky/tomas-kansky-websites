---
name: portfolio-release-deploy
description: >-
  Runs typecheck, production build, Cloudflare Workers Static Assets deployment,
  mandatory Cloudflare zone cache purge, CLI HTTP verification, incremental
  work logging, and Conventional Commit pushes for tomas-kansky.cz. Use when
  shipping code or asset updates to production.
---

# Portfolio Release, Cloudflare Deploy & Verification

Tento skill definuje bezpečný postup pro vydání změn na `https://tomas-kansky.cz` včetně vyčištění cache a záznamu do Work Logu.

## 1. Kontrolní pravidla před nasazením

- **Veřejný repozitář:** Do `wrangler.jsonc` nikdy nepřidávej `account_id`, `zone_id` ani tajné hodnoty. Ponech:
  - `"workers_dev": false`
  - `"assets": { "directory": "./dist", "not_found_handling": "single-page-application" }`
  - `routes` pro `tomas-kansky.cz` a `www.tomas-kansky.cz`.
- **PowerShell 5.1:** Neřetěz příkazy pomocí `&&` nebo `||`. Používej `;` a kontroluj `$LASTEXITCODE`.
- **Bez automatického browser testu:** Po nasazení ověřuj stav přes CLI (`curl.exe`), ne přes browser subagenta (pokud si ho uživatel výslovně nevyžádal).

## 2. Typecheck, Build a Deploy

Spusť v kořeni projektu:

```powershell
npm run lint; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; npm run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; npx wrangler deploy
```

Poznamenej si výsledné `Current Version ID` z výstupu `wrangler deploy`.

Pro suchou kontrolu bez nasazení můžeš použít:

```powershell
npm run deploy:dry-run
```

## 3. Povinný purge Cloudflare cache

Po přepsání souborů se **stejným názvem** (`index.html`, `og-image.png`, `sitemap.xml`, `tomas-*.webp`) může Cloudflare edge krátkodobě vracet zastaralý `CF-Cache-Status: HIT`.

1. Zjisti dynamicky `zone_id` pro doménu `tomas-kansky.cz` (např. přes Cloudflare MCP `GET /zones?name=tomas-kansky.cz` — **nikdy** nehardcoduj ID do repozitáře).
2. Zavolej purge celé zóny:
   - `POST /zones/{zone_id}/purge_cache`
   - Body: `{ "purge_everything": true }`
3. Ověř, že odpověď obsahuje `"success": true`.

## 4. CLI verifikace živých hlaviček

Ověř doménu i dotčené assety přes `curl.exe -sS -I`:

```powershell
curl.exe -sS -I https://tomas-kansky.cz/
curl.exe -sS -I https://tomas-kansky.cz/images/tomas-laptop.webp
curl.exe -sS -I https://tomas-kansky.cz/images/tomas-suit.webp
```

Zkontroluj:
- `HTTP/1.1 200 OK`
- Správný `Content-Type` (`text/html`, `image/webp`, `image/png`, `application/xml`).
- `CF-Cache-Status: MISS` bezprostředně po purge.
- Smazané soubory v `public/images/` už nevrací `image/webp` (díky SPA fallbacku vrátí `text/html`).

**Poznámka pro čtení HTML obsahu v PowerShell 5.1:** Pokud chybí `charset=utf-8` v hlavičce, `$res.Content` v `Invoke-WebRequest` pokazí českou diakritiku. Dekóduj bajty explicitně:

```powershell
[System.Text.Encoding]::UTF8.GetString($res.RawContentStream.ToArray())
```

## 5. Inkrementální Work Log & Git Push

1. Zjisti aktuální lokální čas (`Get-Date -Format "HH:mm"`).
2. Otevři (nebo vytvoř) `work-logs/YYYY-MM-DD.md` — **jeden soubor na den**, starší bloky nikdy nepřepisuj.
   - Přidej nový blok `## [HH:MM – HH:MM] ...` s délkou trvání, kategorií, odrážkovým popisem, seznamem dotčených souborů a plánovanou Conventional Commit zprávou.
   - Přepočítej `Celkový čas` a `Počet bloků` v hlavičce dne.
3. Proveď commit a push do `origin/main` ve formátu Conventional Commits (`<type>: <popisek>`):

```powershell
git status; git add -A; git diff --cached --stat; git commit -m "feat: concise description"; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; git push origin main; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; git status
```
