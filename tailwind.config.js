/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6C1D5F',
        'primary-deep': '#4A1E47',
        secondary: '#84117C',
        success: '#01AC9F',
        cta: '#FF6200',
        'cta-light': '#FF8A3D',
        ink: '#000000',
        'ink-soft': '#5A5A5A',
        line: '#DEDEDE',
        muted: '#F5F2F4',
        accent: '#F5EAF2',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #4A1E47 0%, #6C1D5F 55%, #84117C 100%)',
        'grad-cta': 'linear-gradient(135deg, #FF6200 0%, #FF8A3D 100%)',
        'grad-mesh': `
          radial-gradient(60% 50% at 20% 20%, rgba(132,17,124,.18) 0%, transparent 70%),
          radial-gradient(50% 40% at 80% 0%, rgba(108,29,95,.22) 0%, transparent 70%),
          radial-gradient(45% 40% at 100% 80%, rgba(1,172,159,.14) 0%, transparent 70%),
          radial-gradient(35% 35% at 0% 100%, rgba(255,98,0,.10) 0%, transparent 70%)
        `,
      },
      boxShadow: {
        elegant: '0 24px 60px -28px rgba(74,30,71,.45), 0 8px 24px -12px rgba(74,30,71,.18)',
        glow: '0 0 0 1px rgba(132,17,124,.15), 0 30px 80px -30px rgba(132,17,124,.55)',
        card: '0 1px 0 rgba(0,0,0,.02), 0 12px 32px -16px rgba(74,30,71,.18)',
      },
      animation: {
        'float': 'floatY 6s ease-in-out infinite',
        'pulse-dot': 'pulseDot 4s ease-in-out infinite',
        'fade-up': 'fadeUp .8s ease forwards',
        'fade-in': 'fadeIn .5s ease forwards',
        'slide-in': 'slideIn .25s ease forwards',
        'count-up': 'countUp .6s ease forwards',
      },
      keyframes: {
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '.3' },
          '50%': { opacity: '.9' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        countUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
