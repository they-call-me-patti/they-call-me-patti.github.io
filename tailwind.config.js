// Theme tokens for "They Call Me Patti" — dark service-consulting palette.
// Colors are CSS variables so a single print rule can re-point them.
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './about/*.html', './posts/*.html'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        surface: 'var(--surface)',
        fg: 'var(--fg)',
        mut: 'var(--mut)',
        gold: 'var(--gold)',
        glow: 'var(--glow)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        mono: ['IBM Plex Mono', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
