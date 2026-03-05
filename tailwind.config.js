/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1220",
          800: "#0f1a2e",
          700: "#162035",
          600: "#1d2a42",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#d4b44a",
          dark: "#a8841f",
        },
        bg: {
          light: "#F6F7F9",
        },
      },
      fontFamily: {
        arabic: ["var(--font-arabic)", "sans-serif"],
      },
      borderRadius: {
        card: "14px",
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        card: "0 2px 20px rgba(11,18,32,0.08)",
        "card-hover": "0 8px 40px rgba(11,18,32,0.15)",
        gold: "0 0 0 2px rgba(201,162,39,0.4)",
      },
      animation: {
        "counter-up": "counterUp 1.2s ease-out forwards",
        "fade-in": "fadeIn 0.6s cubic-bezier(0.22,1,0.36,1) forwards",
      },
      keyframes: {
        counterUp: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
