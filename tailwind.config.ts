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
        zemin: "#F4F6FA",
        murekkep: "#0A0F1C",
        gri: "#566076",
        cizgi: "#E1E6EE",
        vurgu: { DEFAULT: "#D6246E", koyu: "#B3185A" },
        // Eski sayfalardaki mor sınıflar yeni vurguya bağlanır.
        purple: { 50: "#F4F6FA", 100: "#EEF1F6", 200: "#E1E6EE", 300: "#C9D1DE", 400: "#8B96AB", 500: "#D6246E", 600: "#D6246E", 700: "#D6246E", 800: "#B3185A", 900: "#B3185A" },
      },
      fontFamily: {
        sans: ["Hanken Grotesk Variable", "system-ui", "sans-serif"],
        display: ["Bricolage Grotesque Variable", "Hanken Grotesk Variable", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
