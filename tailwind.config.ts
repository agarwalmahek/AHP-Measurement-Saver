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
        saffron: "#C9A84C",
        "saffron-dark": "#A8872E",
        "saffron-light": "#E8C96E",
        "deep-brown": "#3B2A1A",
        "medium-brown": "#6B4C2A",
        "cream": "#FFF8F0",
        "cream-dark": "#F5EBD8",
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        lato: ["Lato", "sans-serif"],
      },
      boxShadow: {
        warm: "0 4px 24px rgba(59, 42, 26, 0.12)",
        "warm-lg": "0 8px 40px rgba(59, 42, 26, 0.18)",
      },
    },
  },
  plugins: [],
};
export default config;
