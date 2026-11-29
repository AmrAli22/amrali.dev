/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,ts,tsx,js,jsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1D1D1F',
        'ink-dark': '#000000',
        paper: '#FBFBFD',
        'paper-raised': '#F5F5F7',
        line: '#D2D2D7',
        muted: '#424245',
        subtle: '#6E6E73',
        accent: '#1D1D1F',
        'accent-hover': '#000000',
      },
      fontFamily: {
        display: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro"',
          '"Inter Variable"',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        body: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"SF Pro"',
          '"Inter Variable"',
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
        tighter2: '-0.022em',
      },
      borderRadius: {
        apple: '18px',
      },
      animation: {
        marquee: 'marquee 36s linear infinite',
        'marquee-reverse': 'marquee-reverse 48s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
