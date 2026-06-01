import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

// Pro GitHub Pages nastav v repozitáři proměnnou SITE_URL.
// Příklad: https://uzivatel.github.io/ppp-web
export default defineConfig({
  site: process.env.SITE_URL || "https://poznavani-podstaty.cz",
  base: process.env.BASE_PATH || "/",
  integrations: [
    mdx(),
    tailwind({
      applyBaseStyles: false
    }),
    sitemap()
  ],
  markdown: {
    shikiConfig: {
      theme: "github-light"
    }
  }
});
