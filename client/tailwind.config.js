/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        hotel: {
          blue: '#0C8AC7',
          dark: '#0A6FA3',
          light: '#E8F4FD',
        },
      },
    },
  },
  plugins: [],
};
