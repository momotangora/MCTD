/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        mctd: {
          primary: '#1A3C6E',
          'primary-light': '#2A5298',
          'primary-dark': '#0F2544',
          secondary: '#C8941A',
          'secondary-light': '#E0AD3A',
          'secondary-dark': '#A07714',
          bg: 'var(--mctd-bg)',
          card: 'var(--mctd-card)',
          muted: 'var(--mctd-muted)',
          destructive: '#EF4444',
          border: 'var(--mctd-border)',
          text: 'var(--mctd-text)',
          'text-muted': 'var(--mctd-text-muted)',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      fontSize: {
        'xs': '12px',
        'sm': '14px',
        'base': '16px',
        'lg': '20px',
        'xl': '24px',
        '2xl': '32px',
        '3xl': '48px',
      },
      borderRadius: {
        DEFAULT: '0.75rem',
        'mctd': '0.75rem',
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        'modal': '0 10px 25px rgba(0,0,0,0.15), 0 4px 10px rgba(0,0,0,0.1)',
        'dropdown': '0 4px 12px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)',
        'gold-glow': '0 0 20px rgba(200, 148, 26, 0.4)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
