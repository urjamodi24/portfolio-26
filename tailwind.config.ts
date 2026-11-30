import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px" },
    extend: {
      colors: {
        bg: token("bg"),
        deep: token("bg-deep"),
        surface: token("surface"),
        surface2: token("surface-2"),
        line: token("line"),
        line2: token("line-2"),
        fg: token("fg"),
        muted: token("muted"),
        subtle: token("subtle"),
        dim: token("dim"),
        pink: token("pink"),
        "pink-text": token("pink-text"),
        rose: token("rose"),
        cyan: token("cyan"),
        aqua: token("aqua"),
        violet: token("violet"),
        purple: token("purple"),
        magenta: token("magenta"),
        royal: token("royal"),
        lavender: token("lavender"),
        neon: token("neon"),
        cream: "#F6EFE6",
        indigo: "#3B2A8F",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        // "serif" now maps to the light display face used for accent words.
        serif: ["var(--font-display)", "var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Consolas", "monospace"],
      },
      maxWidth: { page: "1440px" },
      borderRadius: { card: "28px" },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-quart": "cubic-bezier(0.76, 0, 0.24, 1)",
        "out-quint": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        spin: { to: { transform: "rotate(360deg)" } },
        caret: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "spin-slow": "spin 24s linear infinite",
        caret: "caret 1s steps(1) infinite",
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
