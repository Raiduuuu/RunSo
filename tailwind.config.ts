import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF6B6B",
          dark: "#EE5A52",
          light: "#FF8787",
        },
        secondary: {
          DEFAULT: "#4ECDC4",
          dark: "#45B8B0",
          light: "#6DD5CD",
        },
        accent: {
          DEFAULT: "#FFE66D",
          dark: "#F9DC5C",
          light: "#FFF07C",
        },
      },
    },
  },
  plugins: [],
};

export default config;
