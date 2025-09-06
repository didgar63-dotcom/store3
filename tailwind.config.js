/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        luxe: {
          gold: "#C6A567",
          charcoal: "#0E0F12",
          ivory: "#F5F3EF"
        }
      }
    },
  },
  plugins: [],
}
