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
          DEFAULT: "#FF6B00",
          light: "#FF8533",
          dark: "#E85D00",
        },
        secondary: {
          DEFAULT: "#4A7C59",
          light: "#5E9670",
          dark: "#3A6347",
        },
        cream: {
          DEFAULT: "#F5F1E8",
          light: "#F9F7F2",
          dark: "#E8E2D4",
        },
        dark: {
          DEFAULT: "#2C2C2C",
          light: "#4A4A4A",
        },
      },
      boxShadow: {
        "orange-glow": "0 4px 20px rgba(255, 107, 0, 0.3)",
        "container": "0 10px 40px rgba(0, 0, 0, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
