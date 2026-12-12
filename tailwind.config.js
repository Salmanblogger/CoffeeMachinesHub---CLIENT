/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        'nomad-black': '#3B261B',
        'nomad-gold': '#B08B5B',
        'nomad-dark-gold': '#8C6B42',
        'nomad-paper': '#F5F0E6',
        'nomad-cream': '#EAE4D6',
        'nomad-gray': '#E0D8CC',
      },
      animation: {
        'fade-in': 'fadeIn 1.2s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'slide-up': 'slideUp 2s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'slide-right': 'slideRight 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'toast-in': 'toastIn 0.5s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        marquee: 'marquee 20s linear infinite',
        'zoom-in': 'zoomIn 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-down': 'slideDown 0.3s ease-out forwards',
        'spin-reverse': 'spinReverse 1s linear infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(40px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        slideRight: { '0%': { transform: 'translateX(30px)', opacity: '0' }, '100%': { transform: 'translateX(0)', opacity: '1' } },
        slideDown: { '0%': { transform: 'translateY(-10px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        toastIn: { '0%': { transform: 'translateY(-20px) translateX(-50%)', opacity: '0' }, '100%': { transform: 'translateY(0) translateX(-50%)', opacity: '1' } },
        marquee: { '0%': { transform: 'translateX(0%)' }, '100%': { transform: 'translateX(-50%)' } },
        zoomIn: { '0%': { opacity: '0', transform: 'scale(0.96)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        spinReverse: { '0%': { transform: 'rotate(360deg)' }, '100%': { transform: 'rotate(0deg)' } },
      },
    },
  },
  plugins: [],
};
