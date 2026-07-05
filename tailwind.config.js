/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        tc: {
          blue: '#0A5FEF',
          'blue-dark': '#0847B8',
          'blue-tint': '#EAF2FE',
          ink: '#12151C',
          'ink-soft': '#4B5262',
          muted: '#8A90A0',
          border: '#ECEEF2',
          card: '#F7F8FA',
          surface: '#FFFFFF',
          green: '#1AAB65',
          'green-tint': '#E9F8F0',
          amber: '#F5A623',
          'amber-tint': '#FEF6E7',
          red: '#E5484D',
          'red-tint': '#FDECEC'
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif']
      },
      borderRadius: {
        'xl2': '20px'
      },
      boxShadow: {
        soft: '0 1px 2px rgba(18, 21, 28, 0.04), 0 2px 8px rgba(18, 21, 28, 0.04)',
        card: '0 1px 3px rgba(18, 21, 28, 0.05), 0 4px 14px rgba(18, 21, 28, 0.04)',
        pop: '0 8px 24px rgba(10, 95, 239, 0.16)'
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' }
        }
      },
      animation: {
        shimmer: 'shimmer 1.6s ease-in-out infinite'
      }
    },
  },
  plugins: [],
}
