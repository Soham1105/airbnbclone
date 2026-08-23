import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#FF385C",
          dark: "#E31C5F",
          darker: "#BD1E59"
        },
        cta: {
          DEFAULT: "#8B1E3F",
          dark: "#6F1833"
        },
        ink: "#222222",
        subtle: "#717171",
        line: "#EBEBEB"
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif"
        ]
      },
      boxShadow: {
        card: "0 6px 16px rgba(0,0,0,0.12)",
        soft: "0 1px 2px rgba(0,0,0,0.08)"
      }
    }
  },
  plugins: []
};

export default config;
