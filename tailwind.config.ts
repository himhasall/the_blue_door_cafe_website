import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "blue-door": "#2E5E8C",
        "blue-door-deep": "#244A70",
        "navy": "#1A2A3D",
        "cream": "#FDF5E6",
        "cream-warm": "#FFF9EE",
        "sage": "#EFF5EE",
        "sage-deep": "#6B7C5A",
        "peach": "#F5DCC8",
        "terracotta": "#D4926B",
        "terracotta-deep": "#B6764F",
        "sunshine": "#F5E6A3",
        "soft-blue": "#B8CDE0",
        "soft-sage": "#C5D4B8",
        "ink": "#1C1C1C",
        "ink-soft": "#3D3D3D",
        "warm-gray": "#7A7A72",
        "frame": "#E8E3DD",
      },
      fontFamily: {
        serif: ["var(--font-lora)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      borderRadius: {
        DEFAULT: "6px",
        lg: "8px",
      },
      maxWidth: {
        container: "1100px",
      },
    },
  },
  plugins: [],
};
export default config;
