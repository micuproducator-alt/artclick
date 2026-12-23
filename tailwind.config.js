/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // Breakpoints exacte conform standardului
    screens: {
      'xs':  '576px',   // Telefoane mari / landscape
      'sm':  '768px',   // Tablete portret
      'md':  '992px',   // Tablete mari / Laptopuri mici
      'lg':  '1200px',  // Desktop standard
      'xl':  '1400px',  // Monitoare mari / UltraWide
    },
    extend: {
      // Pe Bune palette. Colours are CSS variables, so any section with the class "on-dark"
      // (pine background) swaps them automatically. Every text pair is at least 7.5:1.
      colors: {
        bg:                'rgb(var(--c-bg) / <alpha-value>)',
        'bg-2':            'rgb(var(--c-bg-2) / <alpha-value>)',
        card:              'rgb(var(--c-card) / <alpha-value>)',
        mint:              'rgb(var(--c-accent) / <alpha-value>)',      // accent: pine on light, yellow on dark
        'mint-dim':        'rgb(var(--c-accent) / <alpha-value>)',
        violet:            'rgb(var(--c-accent) / <alpha-value>)',
        ink:               'rgb(var(--c-ink) / <alpha-value>)',
        'ink-dim':         'rgb(var(--c-ink-dim) / <alpha-value>)',
        'ink-faint':       'rgb(var(--c-ink-dim) / <alpha-value>)',
        white:             'rgb(var(--c-overlay) / <alpha-value>)',     // used only for translucent lines and fills
        signal:            '#f5c542',
        'signal-deep':     '#e0ad1f',
        'on-signal':       '#17201d',
        pine:              '#123a31',
        'glass-border':    'var(--glass-border)',
        'glass-border-hi': 'var(--glass-border-hi)',
        line:              'var(--line)',
      },
      fontFamily: {
        bricolage: ['"Bricolage Grotesque"', 'sans-serif'],
        inter:     ['Figtree', 'sans-serif'],
        mono:      ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
