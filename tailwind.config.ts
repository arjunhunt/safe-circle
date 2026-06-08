import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        midnight: { DEFAULT: '#0a0a0f', 50: '#f0f0ff', 100: '#0d0d1a', 200: '#12121f', 300: '#1a1a2e' },
        crimson: { DEFAULT: '#dc2626', light: '#ef4444', glow: '#ff000066' },
        jade: { DEFAULT: '#10b981', light: '#34d399' },
        steel: { DEFAULT: '#94a3b8', light: '#cbd5e1' },
        gold: { DEFAULT: '#f59e0b', light: '#fbbf24' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'pulse-ring': 'pulse-ring 1.5s cubic-bezier(0.4,0,0.6,1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 2s linear infinite',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
        'float': {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        }
      }
    },
  },
  plugins: [],
}
export default config
