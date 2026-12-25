import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: "#07090C",
        raised: "#10171A",
        line: "#1E2A2B",
        edge: "#2B3A3B",
        ink: "#EEF2F0",
        muted: "#94A3A0",
        accent: "#5EEAD4",
        spark: "#FBBF24",
      },
      fontFamily: {
        sans: ["General Sans", "Inter", "system-ui", "sans-serif"],
        display: ["Clash Display", "General Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
