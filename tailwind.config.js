/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0f1a3e',
          800: '#1a2456',
          700: '#1e3068',
          600: '#243a7a',
          500: '#2a4590',
        },
        gold: {
          500: '#c4a84e',
          400: '#d4bc6a',
          300: '#e0cf8e',
        },
        rose: {
          100: '#f5e6f0',
          50: '#faf2f7',
        },
        'blue-accent': '#1a3a8a',
        peach: {
          400: '#d4967a',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
