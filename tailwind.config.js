/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#040a08", 
          primary: "#10b981", 
          surface: "#064e3b"
        }
      }
    },
  },
  plugins: [],
};