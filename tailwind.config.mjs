/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,ts,tsx,js,jsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#2A2419',
        paper: '#F4EEE1',
        'paper-raised': '#FAF5EA',
        line: '#E0D6C3',
        muted: '#5C5648',
        subtle: '#8C8577',
        accent: '#6B7355',
        'accent-soft': '#E8E8D9',
        'accent-ink': '#F7F2E6',
        terra: '#B87355',
        'terra-soft': '#F1DFD1',
      },
      fontFamily: {
        display: ['"Playfair Display Variable"', 'Georgia', 'serif'],
        body: [
          '"Geist Variable"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        mono: ['"SF Mono"', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      maxWidth: {
        content: '72rem',
        prose: '38rem',
      },
      letterSpacing: {
        tightish: '-0.015em',
        tighter2: '-0.03em',
      },
    },
  },
  plugins: [],
};
