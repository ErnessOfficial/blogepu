/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        fontFamily: {
            sans: ['Comfortaa', 'Calibri', 'sans-serif'],
        },
        colors: {
            'brand-purple-dark': '#741b47',
            'brand-purple-bright': '#9900ff',
            'brand-pink-intense': '#ff00ff',
            'brand-pink-pastel': '#ead1dc',
            'brand-blue-dark': '#073763',
            'brand-blue-text': '#1c4587',
            'brand-gray-bg': '#999999',
            'brand-gray-text': '#434343',
        },
        fontSize: {
            '12px': '12px',
            '14px': '14px',
            '16px': '16px',
            '24px': '24px',
        },
        lineHeight: {
            '1.15': '1.15',
            '1.5': '1.5',
        }
    },
  },
  plugins: [],
}