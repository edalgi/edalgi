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
        rosa: {
          50: "#FFF0F6",
          100: "#FCE4EC",
          200: "#F8BBD0",
          300: "#F48FB1",
          400: "#E8A0B4",
          500: "#EC4899",
          600: "#C4687A",
          700: "#AD1457",
        },
        lavanda: {
          50: "#F5F0FF",
          100: "#EDE7F6",
          200: "#D8CBEF",
          300: "#C9B8E8",
          400: "#A78BFA",
          500: "#7C3AED",
        },
        oro: {
          200: "#FDE68A",
          300: "#F0D080",
          400: "#D4A96A",
          500: "#D97706",
          600: "#B8860B",
        },
        crema: "#FDF6EE",
        arena: "#F0E6D6",
        taupe: "#5C4033",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        dancing: ["var(--font-dancing)", "cursive"],
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
