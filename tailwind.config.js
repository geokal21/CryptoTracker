/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom dark mode palette
        dark: {
          primary: '#0F1419',
          secondary: '#16181D',
          tertiary: '#1E2329',
          border: '#2B3139',
        },
        text: {
          primary: '#E6E8EA',
          secondary: '#848E9C',
          tertiary: '#5E6673',
        },
        accent: {
          primary: '#3861FB',
          success: '#0ECB81',
          danger: '#F6465D',
          warning: '#F0B90B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
};
