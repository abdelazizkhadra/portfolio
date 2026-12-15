import type { Config } from 'tailwindcss';

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        surface: v('surface'),
        'surface-2': v('surface-2'),
        line: v('border'),
        control: v('border-control'),
        ink: v('text'),
        muted: v('text-2'),
        accent: v('accent'),
        'accent-hover': v('accent-hover'),
        'on-accent': v('on-accent'),
        'accent-soft': v('accent-soft'),
        focus: v('focus-ring'),
        done: v('status-done'),
        progress: v('status-progress'),
        prototype: v('status-prototype'),
        danger: v('danger'),
      },
      fontFamily: {
        ar: ['var(--font-tajawal)', 'Noto Sans Arabic', 'system-ui', 'sans-serif'],
        en: ['var(--font-plex)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: { content: '1200px', text: '720px' },
      borderRadius: { sm: '8px', md: '12px', lg: '16px' },
      boxShadow: { 'elev-1': 'var(--elev-1)', 'elev-2': 'var(--elev-2)' },
      keyframes: { rise: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } } },
    },
  },
  plugins: [],
} satisfies Config;
