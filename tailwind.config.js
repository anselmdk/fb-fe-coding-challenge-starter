/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "danskebank-primary": "#002346",
        "danskebank-secondary": "#003778",
        "danskebank-accent": "#0a5ef0",
      },
    },
  },
  plugins: [],
};
