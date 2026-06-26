import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "ds-black": "#080808",
        "ds-dark":  "#111111",
        "ds-card":  "#141414",
        "ds-line":  "#1e1e1e",
        "ds-white": "#f2f2f0",
        "ds-grey":  "#666666",
        "ds-red":   "#e8001d",
        "ds-blue":  "#0055ff",
      },
      fontFamily: {
        display: ["var(--font-syne)", "Syne", "ui-sans-serif", "system-ui"],
        body:    ["var(--font-space)", "Space Grotesk", "ui-sans-serif", "system-ui"],
      },
      transitionDuration: {
        "400": "400ms",
      },
    },
  },
  plugins: [],
};

export default config;
