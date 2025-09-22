/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        'max-1640': { max: '1640px' }, // 小于1330px
        'max-1690': { max: '1690px' }, // 小于1650px
        'max-1400': { max: '1400px' } // 小于1640px
      },
      colors: {
        'custom-red': '#FF0000',
        'custom-orange': '#F9720E'
      }
    }
  },
  plugins: []
};
