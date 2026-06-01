/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        paper: "#F8F4EA",
        ink: "#162033",
        muted: "#667085",
        line: "#E5DDCE",
        gold: "#B88A3B",
        goldSoft: "#F1DFC2",
        blue: "#253858"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(22, 32, 51, 0.08)"
      }
    }
  },
  plugins: []
};
