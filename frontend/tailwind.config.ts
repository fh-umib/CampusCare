import type { Config } from 'tailwindcss';

export default {
  // `dark:` follows the theme button (data-theme on <html>), not only the device setting.
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {}
  },
  plugins: []
} satisfies Config;

