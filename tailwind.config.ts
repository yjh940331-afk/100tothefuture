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
        // 브랜드: 어거스타 페어웨이 그린 + 샴페인 브라스 골드 + 웜 아이보리
        fairway: {
          50: "#f1f6f3",
          100: "#dde9e1",
          200: "#bdd4c5",
          300: "#8fb59d",
          400: "#5d9171",
          500: "#396f4e",
          600: "#28573b",
          700: "#1f4630",
          800: "#193827",
          900: "#142c20",
          950: "#0d1f16",
        },
        gold: {
          50: "#fbf8f1",
          100: "#f4ecd9",
          200: "#e8d8b2",
          300: "#d8bd82",
          400: "#c7a35a",
          500: "#b58d42",
          600: "#997233",
          700: "#7d5929",
          800: "#674925",
          900: "#563d21",
        },
        sand: {
          100: "#f2ede2",
          200: "#e6dfd0",
          300: "#d6ccb8",
        },
        cream: "#f7f4ed",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        serif: [
          "var(--font-serif)",
          "Georgia",
          "Times New Roman",
          "serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(13,31,22,0.03), 0 8px 24px -6px rgba(13,31,22,0.05)",
        "card-hover":
          "0 4px 10px rgba(13,31,22,0.05), 0 18px 36px -10px rgba(13,31,22,0.10)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
