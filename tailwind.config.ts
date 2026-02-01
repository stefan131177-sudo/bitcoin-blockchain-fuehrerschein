import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        btc: {
          orange: "#F7931A",
          black: "#0B0B0B",
          dark: "#1E1E1E",
          white: "#FFFFFF",
          gray: "#2A2A2A"
        }
      },
      boxShadow: {
        // subtile FinTech Shadows
        soft: "0 10px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)"
      },
      borderRadius: {
        // modern rounded corners
        xl2: "1rem",
        xl3: "1.25rem"
      }
    }
  },
  plugins: []
} satisfies Config;
