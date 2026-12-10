import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config = {
  darkMode: ["class"],
  content: ["./src/**/*.{astro,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: token("paper"),
        surface: token("surface"),
        tint: token("tint"),
        ink: token("ink"),
        muted: token("muted"),
        line: token("line"),
        accent: token("accent"),
        pink: token("pink"),
        mint: token("mint"),
        mark: token("mark"),
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgb(var(--shadow) / 0.06), 0 14px 34px -16px rgb(var(--shadow) / 0.22)",
        lift: "0 2px 4px rgb(var(--shadow) / 0.08), 0 28px 56px -20px rgb(var(--shadow) / 0.35)",
      },
      backgroundImage: {
        holo: "linear-gradient(115deg, rgb(var(--accent)) 0%, rgb(var(--pink)) 45%, rgb(var(--mark)) 72%, rgb(var(--mint)) 100%)",
      },
      keyframes: {
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
        drift: {
          to: { transform: "translate3d(2.5rem, -1.5rem, 0) scale(1.15)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        drift: "drift 16s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
