/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base system
        bg: "#0E0E10",
        surface: "#16161A",
        border: "#26262B",

        // Text
        text: "#EAEAF0",
        muted: "#A1A1AA",

        // Accent (burnt orange — controlled use only)
        primary: "#C2410C",
        accent: "#EA580C",
      },

      fontFamily: {
        heading: ["Space Grotesk", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },

      boxShadow: {
        soft: "0 10px 30px rgba(0, 0, 0, 0.4)",
      },

      borderRadius: {
        xl: "14px",
        "2xl": "18px",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)", // premium motion feel
      },
    },
  },
  plugins: [],
};