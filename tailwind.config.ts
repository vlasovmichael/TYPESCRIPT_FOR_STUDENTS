// tailwind.config.js
import { type Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './styles/globals.css'],
  theme: {
    extend: {
      keyframes: {
        wiggleBounce: {
          '0%, 100%': { transform: 'rotate(0deg) translateY(0)' },
          '20%': { transform: 'rotate(-5deg) translateY(-1px)' },
          '40%': { transform: 'rotate(5deg) translateY(-2px)' },
          '60%': { transform: 'rotate(-3deg) translateY(-1px)' },
          '80%': { transform: 'rotate(3deg) translateY(-1px)' },
        },
      },
      animation: {
        wiggleBounce: 'wiggleBounce 0.6s ease-in-out',
      },
    },
  },
  plugins: [],
};
export default config;
