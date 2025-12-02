/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0066ff",
        "primary-dark": "#0052cc",
        secondary: "#00ffff",
        accent: "#ff00ff",
        dark: "#0a0a0f",
        darker: "#050508",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
