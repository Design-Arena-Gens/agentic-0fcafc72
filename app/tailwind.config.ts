import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f2f9ff",
          100: "#d5ecff",
          200: "#a8d4ff",
          300: "#7cbaff",
          400: "#4f9eff",
          500: "#2f82ff",
          600: "#1f66e0",
          700: "#184fb3",
          800: "#123987",
          900: "#0a2359"
        }
      },
      borderRadius: {
        xl: "1.25rem"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};

export default config;
