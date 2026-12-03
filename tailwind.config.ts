import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        border: "#dfe3e8",
        ink: "#17232d",
        muted: "#68747e",
        accent: "#176b5b",
        panel: "#f7f8f9",
        danger: "#c44336",
        warning: "#b87518",
      },
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
