import { fileURLToPath } from 'url';
import path from 'path';

// Resolve content globs against this file's own location, not the CWD the
// build command was invoked from (see vite.config.js for the same gotcha).
const rootDir = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('tailwindcss').Config} */
export default {
  content: [path.join(rootDir, 'index.html'), path.join(rootDir, 'src/**/*.{js,jsx}')],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2096C4',
          dark: '#186a8c',
          light: '#e8f5fa',
        },
      },
      fontFamily: {
        heading: ['Urbanist', 'sans-serif'],
        sans: ['Open Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
