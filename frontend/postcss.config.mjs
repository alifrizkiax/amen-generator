import { fileURLToPath } from 'url';
import path from 'path';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default {
  plugins: {
    tailwindcss: { config: path.resolve(rootDir, 'tailwind.config.js') },
    autoprefixer: {},
  },
};
