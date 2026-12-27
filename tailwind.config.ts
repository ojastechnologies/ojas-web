import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";
import colors from "tailwindcss/colors";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        white: "#ffffff",
        paper: "#ffffff",
        pearl: "rgb(var(--p-pearl) / <alpha-value>)",
        peach: "rgb(var(--p-peach) / <alpha-value>)",
        "peach-deep": "rgb(var(--p-peach-deep) / <alpha-value>)",
        ink: {
          950: "rgb(var(--p-ink-950) / <alpha-value>)",
          900: "rgb(var(--p-ink-900) / <alpha-value>)",
          700: "rgb(var(--p-ink-700) / <alpha-value>)",
          500: "rgb(var(--p-ink-500) / <alpha-value>)",
          400: "rgb(var(--p-ink-400) / <alpha-value>)",
        },
        navy: {
          ...colors.blue,
          950: "rgb(var(--p-navy-950) / <alpha-value>)",
          900: "rgb(var(--p-navy-900) / <alpha-value>)",
          800: "rgb(var(--p-navy-800) / <alpha-value>)",
          700: "rgb(var(--p-navy-700) / <alpha-value>)",
          100: "rgb(var(--p-navy-100) / <alpha-value>)",
          50: "rgb(var(--p-navy-50) / <alpha-value>)",
        },
        apricot: {
          ...colors.orange,
          600: "rgb(var(--p-apricot-600) / <alpha-value>)",
          500: "rgb(var(--p-apricot-500) / <alpha-value>)",
          400: "rgb(var(--p-apricot-400) / <alpha-value>)",
          200: "rgb(var(--p-apricot-200) / <alpha-value>)",
          100: "rgb(var(--p-apricot-100) / <alpha-value>)",
          50: "rgb(var(--p-apricot-50) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "flow-dash": {
          to: { strokeDashoffset: "-24" },
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "flow-dash": "flow-dash 1.2s linear infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [typography],
} satisfies Config;
