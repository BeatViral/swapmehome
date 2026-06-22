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
        mist: "#F8FAFC",
        sea: "#67E8F9",
        blue: "#2563EB",
        green: "#10B981",
        gold: "#F59E0B",
        rose: "#F43F5E"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(8, 17, 31, 0.14)",
        lift: "0 12px 35px rgba(37, 99, 235, 0.22)"
      },
      fontFamily: {
        sans: ["Inter", "Manrope", "Geist", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
