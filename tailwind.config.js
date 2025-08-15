/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 70%, 50%)',
        accent: 'hsl(160, 70%, 45%)',
        bg: 'hsl(220, 20%, 12%)',
        surface: 'hsl(220, 20%, 15%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
        'modal': '0 12px 32px hsla(0, 0%, 0%, 0.2)',
      },
      animation: {
        'fast': '150ms cubic-bezier(0.22,1,0.36,1)',
        'base': '250ms cubic-bezier(0.22,1,0.36,1)',
        'slow': '400ms cubic-bezier(0.22,1,0.36,1)',
      }
    },
  },
  plugins: [],
}