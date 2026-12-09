/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#f2eef9',
          2: '#fbf9fe',
          3: '#e4daf3',
        },
        ink: {
          DEFAULT: '#1c1727',
          soft: '#5a5268',
        },
        iris: '#5b3df5',
        lilac: '#cbb9ea',
        coral: '#d9482f',
        moss: '#2f7d5a',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'Cambria', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        hard: '4px 4px 0 0 #1c1727',
        'hard-sm': '2px 2px 0 0 #1c1727',
        'hard-lg': '6px 6px 0 0 #1c1727',
      },
    },
  },
  plugins: [],
};
