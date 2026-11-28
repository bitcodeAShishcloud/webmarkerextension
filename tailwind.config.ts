import type { Config } from 'tailwindcss';

const token = (name: string) => `rgb(var(--wm-${name}) / <alpha-value>)`;

export default {
  content: ['./src/**/*.{ts,tsx}', './entrypoints/**/*.html'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'wm-canvas': token('canvas'),
        'wm-bg': token('bg'),
        'wm-fg': token('fg'),
        'wm-muted': token('muted'),
        'wm-border': token('border'),
        'wm-surface': token('surface'),
        'wm-accent': token('accent'),
        'wm-accent-strong': token('accent-strong'),
        'wm-sky': token('sky'),
        'wm-link': token('link'),
        'wm-auto': token('auto'),
      },
      // System fonts only, as in the dsh.directory site.
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace',
        ],
      },
      boxShadow: {
        soft: '0 1px 2px rgb(var(--wm-shadow) / 0.06), 0 8px 24px rgb(var(--wm-shadow) / 0.08)',
        pop: '0 2px 6px rgb(var(--wm-shadow) / 0.08), 0 16px 40px rgb(var(--wm-shadow) / 0.16)',
      },
    },
  },
  plugins: [],
} satisfies Config;
