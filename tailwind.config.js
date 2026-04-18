/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        ink: '#1f1d1a',
        paper: '#f7f3ec',
        cream: '#efe8dc',
        muted: '#6b6761',
        line: '#e0d9cc',
        amber: '#d97b2e',
        'amber-soft': '#f5e4d2',
        sage: '#5f7a68',
        'sage-soft': '#d8e1d6',
        rust: '#a8452b',
      },
      boxShadow: {
        card: '0 1px 2px rgba(31, 29, 26, 0.04), 0 1px 3px rgba(31, 29, 26, 0.03)',
      },
    },
  },
  plugins: [],
};
