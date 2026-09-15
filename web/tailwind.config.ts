import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",

        // Paper / ink palette. Series colors are for bars, dots and fills;
        // text in a semantic color uses the matching `-ink` shade.
        page: "#eae2d2",
        shell: "#f6f1e6",
        surface: "#fffdf8",
        ink: "#22303f",
        navy: "#16304a",
        gold: { DEFAULT: "#c9a24a", ink: "#8a6d23", eyebrow: "#7a6020" },
        leaf: { DEFAULT: "#43a85a", ink: "#2f7d43" },
        terracotta: { DEFAULT: "#d9543b", ink: "#b5402a", deep: "#a63b26" },
        ember: { DEFAULT: "#e08a4a", ink: "#a8621f" },
        slatey: "#9aa6b4",
      },
      opacity: {
        3: "0.03",
        4: "0.04",
        6: "0.06",
        7: "0.07",
        8: "0.08",
        9: "0.09",
        12: "0.12",
        13: "0.13",
        14: "0.14",
        16: "0.16",
        18: "0.18",
        22: "0.22",
        28: "0.28",
        72: "0.72",
        78: "0.78",
        82: "0.82",
      },
      borderRadius: {
        shell: "28px",
        panel: "22px",
        inner: "18px",
      },
      boxShadow: {
        card: "0 18px 40px -34px rgba(20, 30, 40, 0.5)",
        "card-soft": "0 18px 40px -36px rgba(20, 30, 40, 0.5)",
        shell: "0 40px 80px -55px rgba(20, 30, 40, 0.55)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "Space Mono", "ui-monospace", "monospace"],
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.85" },
        },
      },
      animation: {
        shimmer: "shimmer 1.4s ease-in-out infinite",
        "spin-fast": "spin 0.8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
