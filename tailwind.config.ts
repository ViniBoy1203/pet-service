import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#FDECEB",
          100: "#FAD5D2",
          200: "#F3ABA4",
          300: "#EC8077",
          400: "#E65A4D",
          500: "#E2231A", // brand red (from logo)
          600: "#C71D15",
          700: "#9E1711",
          800: "#76110D",
          900: "#4E0B08",
        },
        accent: {
          50: "#FDF4F2",
          100: "#FBE5E1",
          200: "#F4C7C0", // soft pink from logo ears
          300: "#ECA89E",
        },
        ink: {
          DEFAULT: "#232123",
          50: "#F7F6F6",
          100: "#E9E7E8",
          400: "#766F70",
          600: "#4A4547",
          900: "#1A1819",
        },
        cream: "#FFF9F7",
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        display: ["var(--font-baloo)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(226, 35, 26, 0.12)",
        soft: "0 8px 30px -8px rgba(35, 33, 35, 0.15)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        wag: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.6s ease-out both",
        wag: "wag 1.2s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
