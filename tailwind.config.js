/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Shaxsiy shriftlar integratsiyasi
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        mono: ["Space Mono", "monospace"],
        bebas: ["Bebas Neue", "sans-serif"],
      },
      // Maxsus animatsiyalar (Timeline ko'tarilish effekti uchun)
      keyframes: {
        rise: {
          "0%": {
            opacity: "0",
            transform: "translateY(8px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },
      animation: {
        rise: "rise 0.5s ease forwards",
      },
    },
  },
  plugins: [],
};
