// tailwind.config.js
import { type Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './styles/globals.css'],
  theme: {
    container: {
      center: true,
      padding: '1.25rem',
      screens: {
        sm: '600px',
        md: '728px',
        lg: '984px',
        xl: '1353px',
        '2xl': '1353px',
      },
    },
  },
  plugins: [],
};
export default config;
