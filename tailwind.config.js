/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0066CC',
        secondary: '#00D4FF',
        accent: '#FF6B6B',
        success: '#2ECC71',
        neutral: '#F0F2F5',
        dark: '#1a1a2e'
      },
      boxShadow: {
        light: '0 1px 3px rgba(0,0,0,0.1)',
        medium: '0 4px 6px rgba(0,0,0,0.1)',
        heavy: '0 10px 25px rgba(0,0,0,0.2)',
        glow: '0 0 20px rgba(0, 102, 204, 0.3)'
      },
      borderRadius: {
        smBtn: '4px',
        card: '8px',
        modal: '16px'
      }
    }
  },
  plugins: []
}

