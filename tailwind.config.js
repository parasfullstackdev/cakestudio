/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bakery: {
          pink: '#FFAFF0', // Primary header / background color
          cream: '#FFF6E5', // Main background color
          altCream: '#FCF8E6', // Custom cream for hero and bottom section
          brown: '#4A2B23', // Dark text / block background
          lightBrown: '#F0E5D8', // Secondary light background for cards
          darkerBrown: '#3A1E16', // For darker buttons
          white: '#FFFFFF',
          textMuted: '#8B7E77',
        }
      },
      fontFamily: {
        serif: ['"Cooper Black"', '"Recoleta"', 'serif'], // Heavy serif for headings
        sans: ['"Inter"', 'sans-serif'], // Body font
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'soft': '0 10px 30px rgba(0,0,0,0.06)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      }
    },
  },
  plugins: [],
}