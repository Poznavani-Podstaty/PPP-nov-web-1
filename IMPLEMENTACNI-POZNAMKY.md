# Implementační poznámky pro PPP web

## Co je hotové

- Základní Astro projekt
- Layout, hlavička, patička
- Úvodní stránka
- Stránka „Začni zde“
- Archiv přednášek
- Detail přednášky
- Archiv citátů
- Detail citátu
- Témata a tematické stránky
- Reference
- Kontakt
- Klientské vyhledávání a filtrování
- MDX obsahové kolekce
- GitHub Pages workflow
- SEO základ: title, description, canonical, OpenGraph, sitemap

## Co je potřeba doplnit před ostrým spuštěním

1. Nahradit ukázkové YouTube odkazy konkrétními videi z kanálu PPP.
2. Upravit e-mail v `src/data/siteConfig.ts`.
3. Dopsat reálné texty přednášek a citátů.
4. Případně přidat oficiální logo a fotky.
5. Rozhodnout hosting: GitHub Pages, Cloudflare Pages, Netlify nebo Vercel.

## Kde se mění hlavní nastavení

`src/data/siteConfig.ts`

## Kde se přidává obsah

- Přednášky: `src/content/lectures/`
- Citáty: `src/content/quotes/`
- Témata: `src/content/topics/`
- Reference: `src/content/references/`
