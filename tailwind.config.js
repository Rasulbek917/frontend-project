/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff4ed",
          100: "#ffe4d3",
          400: "#ff8a3d",
          500: "#f9670e",  // asosiy accent — issiq, gamburgerga mos "olov" rangi
          600: "#e04f00",
          900: "#7a2600",
        },
        char: "#231710", // ko'mir-jigarrang — sticky panel/matn uchun
      },
      fontFamily: {
        display: ["'Fredoka'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      borderRadius: { xl2: "1.25rem" },
    },
  },
  plugins: [],
};
