import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#05060f", navy: "#0a0d1f", violet: "#8b5cf6", volt: "#3b82f6", aqua: "#22d3ee" },
    fontFamily: { sans: ["var(--font-body)", "system-ui", "sans-serif"], display: ["var(--font-display)", "system-ui", "sans-serif"] } } },
  plugins: [],
} satisfies Config;
