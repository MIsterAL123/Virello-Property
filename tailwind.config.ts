import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0D9488",
          light: "#CCFBF1",
          dark: "#0F6E56",
        },
        gold: {
          DEFAULT: "#B8963E",
          light: "#FEF3C7",
        },
        navy: "#1E2A3A",
        charcoal: "#374151",
        offwhite: "#F9FAFB",
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 60px -24px rgba(15, 23, 42, 0.18)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(13, 148, 136, 0.14), transparent 30%), radial-gradient(circle at bottom right, rgba(184, 150, 62, 0.12), transparent 30%)",
      },
      animation: {
        "slow-pulse": "pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
