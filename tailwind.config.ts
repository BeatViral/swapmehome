import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#08111F",
        graphite: "#172033",
        mist: "#F7FBFF",
        sea: "#06B6D4",
        blue: "#2563EB",
        green: "#10B981",
        gold: "#FBBF24",
        rose: "#F43F5E",
        coral: "#FF5C7A",
        violet: "#7C3AED",
        lime: "#84CC16"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(8, 17, 31, 0.14)",
        glow: "0 26px 80px rgba(6, 182, 212, 0.22)",
        lift: "0 14px 36px rgba(37, 99, 235, 0.28)"
      },
      fontFamily: {
        sans: ["Inter", "Manrope", "Geist", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
