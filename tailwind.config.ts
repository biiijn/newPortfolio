import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './index.tsx',
    './App.tsx',
    './components/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        primary: '#EE5A2C',
        secondary: '#D9461A',
        orange: {
          DEFAULT: '#EE5A2C',
          deep: '#D9461A',
        },
        paper: {
          DEFAULT: '#F6F5F2',
          tint: '#FAF1EC',
        },
        ink: {
          DEFAULT: '#121212',
          muted: '#52524E',
          subtle: '#8A8A86',
        },
        cardDark: '#141414',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
