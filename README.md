# Poznávání podstaty — nový web PPP

První funkční verze webu v Astro, Tailwind CSS a MDX.

## Co projekt obsahuje

- Úvodní stránku jako rozcestník
- Stránku „Začni zde“
- Archiv přednášek s filtrováním
- Detail přednášky s YouTube embedem
- Archiv citátů s filtrováním
- Detail citátu se souvislostmi
- Tematické rozcestníky
- Reference
- Kontakt
- SEO metadata, sitemap, robots.txt
- GitHub Actions workflow pro nasazení na GitHub Pages

## Lokální spuštění

```bash
npm install
npm run dev
```

Web poběží na adrese, kterou vypíše Astro, typicky:

```txt
http://localhost:4321
```

## Build

```bash
npm run build
npm run preview
```

## Přidání nové přednášky

Vytvoř nový soubor v:

```txt
src/content/lectures/
```

Například:

```txt
src/content/lectures/moje-prednaska.mdx
```

Použij stejnou strukturu jako ukázkové soubory.

## Přidání nového citátu

Vytvoř nový soubor v:

```txt
src/content/quotes/
```

## GitHub Pages

Soubor `.github/workflows/deploy.yml` je připravený. V GitHub repozitáři zapni:

Settings → Pages → Source → GitHub Actions

Pokud web běží v projektovém repozitáři, může být potřeba nastavit `BASE_PATH`, například:

```txt
/ppp-web/
```

Nejjednodušší pro ostrý web je nasadit přes Cloudflare Pages, Vercel nebo Netlify, kde není potřeba řešit base path.
