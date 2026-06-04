/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        c: {
          bg:      '#080c14',
          surface: '#0e1420',
          card:    '#131a26',
          border:  '#1c2536',
          muted:   '#263044',
          // accents
          cyan:    '#00d4ff',
          gold:    '#f5c842',
          green:   '#22c55e',
          red:     '#f43f5e',
          orange:  '#fb923c',
          purple:  '#a78bfa',
          teal:    '#2dd4bf',
          blue:    '#3b82f6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      animation: {
        'fade-up': 'fadeUp 0.35s ease-out both',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseDot: { '0%,100%': { opacity: '1', transform: 'scale(1)' }, '50%': { opacity: '0.35', transform: 'scale(0.75)' } },
      },
    },
  },
  plugins: [],
}
