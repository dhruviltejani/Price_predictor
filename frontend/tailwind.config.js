/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary color scheme
        primary: '#3D5A7D',
        'primary-dark': '#2D4A6D',
        'on-primary': '#FFFFFF',
        
        // Secondary color scheme
        secondary: '#FF6B6B',
        'secondary-dark': '#E85555',
        'on-secondary': '#FFFFFF',
        
        // Surface colors
        surface: '#FFFFFF',
        'surface-dim': '#F5F5F5',
        'on-surface': '#1A1A1A',
        'on-surface-variant': '#666666',
        
        // Additional colors
        success: '#4CAF50',
        warning: '#FFC107',
        error: '#F44336',
        info: '#2196F3',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'xs': '0.5rem',
        'sm': '1rem',
        'md': '1.5rem',
        'lg': '2rem',
        'xl': '3rem',
      },
      borderRadius: {
        'xs': '0.25rem',
        'sm': '0.375rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
      },
    },
  },
  plugins: [],
}
