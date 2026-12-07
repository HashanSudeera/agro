/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        agro: {
          cream: "rgb(var(--color-agro-cream) / <alpha-value>)",
          surface: "rgb(var(--color-agro-surface) / <alpha-value>)",
          "surface-alt": "rgb(var(--color-agro-surface-alt) / <alpha-value>)",
          sage: "rgb(var(--color-agro-sage) / <alpha-value>)",
          primary: "rgb(var(--color-agro-primary) / <alpha-value>)",
          "primary-hover": "rgb(var(--color-agro-primary-hover) / <alpha-value>)",
          "primary-soft": "rgb(var(--color-agro-primary-soft) / <alpha-value>)",
          accent: "rgb(var(--color-agro-accent) / <alpha-value>)",
          gold: "rgb(var(--color-agro-gold) / <alpha-value>)",
          ink: "rgb(var(--color-agro-ink) / <alpha-value>)",
          muted: "rgb(var(--color-agro-muted) / <alpha-value>)",
          placeholder: "rgb(var(--color-agro-placeholder) / <alpha-value>)",
          border: "rgb(var(--color-agro-border) / <alpha-value>)",
          "input-border": "rgb(var(--color-agro-input-border) / <alpha-value>)",
          "danger-bg": "rgb(var(--color-agro-danger-bg) / <alpha-value>)",
          "danger-border": "rgb(var(--color-agro-danger-border) / <alpha-value>)",
          "danger-text": "rgb(var(--color-agro-danger-text) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["serif"],
        sans: ["System"],
        mono: ["monospace"],
      },
    },
  },
  plugins: [],
};
