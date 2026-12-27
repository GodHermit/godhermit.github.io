/** @type {import('tailwindcss').Config} */
const config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        parchment: 'var(--parchment)',
        ivory: 'var(--ivory)',
        red: 'var(--red)',
        lavender: 'var(--lavender)',
        mist: 'var(--mist)',
        sage: 'var(--sage)',
        ink: 'var(--ink)',
        charcoal: 'var(--charcoal)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        sans: 'var(--font-sans)',
        mono: 'var(--font-mono)',
        hand: 'var(--font-hand)',
      },
    },
  },
};

export default config;
