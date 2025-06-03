// tailwind.config.js
import { type Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './styles/globals.css'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(255, 99, 71)',
        secondary: '#6B7280',
        accent: '#10B981',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
