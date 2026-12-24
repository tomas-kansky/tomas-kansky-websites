---
name: portfolio-media-assets
description: >-
  Processes transparent PNG studio portraits into cropped, optimized WebP
  assets under public/images/ and regenerates the 1200x630 OpenGraph image
  public/og-image.png using Python Pillow. Use when adding, replacing, or
  resizing portraits, project visuals, or social sharing images.
---

# Portfolio Media & Image Assets

Tento skill popisuje ověřený postup pro přípravu portrétů a sociální karty OpenGraph bez bílých lemů, špatných rozměrů nebo zbytečně velkých souborů.

## 1. Požadavky prostředí

- Používej Python s knihovnou **Pillow** (s podporou WebP).
- Na Windows spouštěj Python příkazem **`py`** (ne holým `python`, který může vést na Windows Store stub).
- Ověření dostupnosti:
  ```powershell
  py -c "from PIL import Image, features; print(features.check('webp'))"
  ```

## 2. Zpracování transparentních PNG portrétů do WebP

1. **Vždy nejprve ověř alfa průhlednost** — některé obrázky vypadají v náhledu bíle, ale mají plnou průhlednost; jiné mohou mít skutečně bílé pozadí.
   - Zkontroluj `im.mode == "RGBA"` a alfa hodnotu rohových pixelů (`<= 16`).
   - Pokud obrázek **není** transparentní, zastav se a vyřeš vyříznutí pozadí dřív, než přepíšeš produkční WebP.
2. **Ořez podle prahované alfa masky:** Použij práh `alpha > 16` před `.getbbox()`, aby slabý „prach“ v rozích nedeformoval ořez.
   - Doporučené okraje: `top_pad = 28`, `side_pad = 16`, spodek zarovnaný bez spodního paddingu (`bottom`).
3. **Resize (`Image.Resampling.LANCZOS`) a uložení:**
   - Hero portrét (`public/images/tomas-hero.webp`): max šířka `800 px`.
   - Ostatní portréty (`tomas-laptop.webp`, `tomas-suit.webp` apod.): max šířka `760–780 px`.
   - Ulož jako `WEBP` s `quality=88, method=6` (typicky `40–65 KB`).
4. **Ukázkový skript (PowerShell 5.1 safe):**
   ```powershell
   @'
   import os
   from PIL import Image

   src = r"CESTA_KE_ZDROJOVEMU_PNG.png"
   dst = r"public\images\tomas-novy.webp"
   max_w = 780

   im = Image.open(src)
   if im.mode != "RGBA" or im.getpixel((0, 0))[3] > 16:
       raise SystemExit(f"NON_TRANSPARENT: mode={im.mode} px0={im.getpixel((0,0))}")

   alpha = im.getchannel("A")
   mask = alpha.point(lambda a: 255 if a > 16 else 0)
   bbox = mask.getbbox()
   left, top, right, bottom = bbox
   crop_box = (
       max(0, left - 16),
       max(0, top - 28),
       min(im.width, right + 16),
       min(im.height, bottom),
   )
   cropped = im.crop(crop_box)
   if cropped.width > max_w:
       new_h = round(cropped.height * (max_w / cropped.width))
       cropped = cropped.resize((max_w, new_h), Image.Resampling.LANCZOS)
   cropped.save(dst, "WEBP", quality=88, method=6)
   print(f"SAVED: {dst} {cropped.width}x{cropped.height} {os.path.getsize(dst)/1024:.1f}KB")
   '@ | py -
   ```
5. **Úklid a napojení v kódu:**
   - Pokud nahrazuješ starší soubor jiného jména, starý soubor z `public/images/` smaž a ověř přes `Select-String`, že na něj nikde nezůstala reference.
   - Aktualizuj přesné atributy `width` a `height` v dotčených komponentách (`Hero.tsx`, `About.tsx`, `Contact.tsx`, `ServicesPage.tsx`) podle vypsaných finálních rozměrů.
   - Aktualizuj `alt` texty v `src/data/portfolioContent.ts` v **obou** jazycích (`cs` i `en`).

## 3. Regenerace OpenGraph karty (`public/og-image.png`)

- Finální rozměr musí být přesně **`1200×630 px`**.
- Pro průhledné tvary a kobaltové kruhy v Pillow vytvoř kreslící kontext s RGBA režimem: `ImageDraw.Draw(canvas, "RGBA")` (jinak Pillow alfa kanál ignoruje).
- Používej fonty s plnou českou diakritikou (např. `Segoe UI Bold` / `Consolas` na Windows).
- Portrét umísti na **světlý warm-stone pravý panel** a ořízni ho přísně do hranic panelu, aby nepřetékal přes okraj ani nepřekrýval text nebo doménu `tomas-kansky.cz`.
- Pokud měníš hlavní portrét (`tomas-hero.webp`), aktualizuj i pole `image` v Schema.org `Person` JSON-LD v `index.html`.
- Po přepsání stejného názvu souboru (`tomas-laptop.webp`, `og-image.png` apod.) po nasazení **vždy** vymaž cache zóny Cloudflare (viz skill `portfolio-release-deploy`).
