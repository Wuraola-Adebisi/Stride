import type { Config } from "tailwindcss";

// Components use these semantic names only. Values live in app/globals.css.
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: "rgb(var(--color-ground) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        sunken: "rgb(var(--color-sunken) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        faint: "rgb(var(--color-faint) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        field: "rgb(var(--color-field) / <alpha-value>)",
        brand: { DEFAULT: "rgb(var(--color-brand) / <alpha-value>)", deep: "rgb(var(--color-brand-deep) / <alpha-value>)", soft: "rgb(var(--color-brand-soft) / <alpha-value>)" },
        signal: "rgb(var(--color-signal) / <alpha-value>)",
        night: "rgb(var(--color-night) / <alpha-value>)",
        caution: { DEFAULT: "rgb(var(--color-caution) / <alpha-value>)", soft: "rgb(var(--color-caution-soft) / <alpha-value>)", line: "rgb(var(--color-caution-line) / <alpha-value>)" },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      borderRadius: {
        field: "12px",
        card: "20px",
        panel: "28px",
      },
      boxShadow: {
        panel: "0 1px 2px rgba(18, 21, 19, .04), 0 12px 32px rgba(18, 21, 19, .06)",
        float: "0 18px 48px rgba(18, 21, 19, .16)",
      },
      transitionTimingFunction: {
        standard: "cubic-bezier(.2,.8,.2,1)",
      },
    },
  },
  plugins: [],
};

export default config;
