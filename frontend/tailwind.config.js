/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E069E4',
          dark: '#B052B4',
          light: '#F18FF5',
        },
        secondary: {
          DEFAULT: '#8A2BE2',
          dark: '#6A1CB2',
          light: '#AA4AFF',
        },
        background: {
          DEFAULT: '#0C0B1D',
          surface: '#141332',
          card: '#1B1A45',
          card: '#1e1e38',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-primary': 'linear-gradient(to right, #7928ca, #ff0080)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}

