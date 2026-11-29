/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0B0F0D',
          950: '#070A09',
          900: '#0B0F0D',
          800: '#131916',
          700: '#1C2420',
          600: '#29332E',
        },
        ivory: {
          DEFAULT: '#F5F3EE',
          50: '#FAF9F5',
          100: '#F5F3EE',
          200: '#EAE6DD',
          300: '#DCD6C9',
        },
        ink: {
          DEFAULT: '#121614',
          muted: '#525C56',
          subtle: '#68736D',
        },
        court: {
          50: '#EDFBF2',
          100: '#D3F6E0',
          200: '#A9ECC4',
          300: '#6EDCA0',
          400: '#16C167',
          500: '#0D7D41',
          600: '#0B6B38',
          700: '#09592E',
          800: '#0B4A29',
          900: '#093B21',
          950: '#052213',
        },
        optic: {
          DEFAULT: '#C2F051',
          dark: '#A5D934',
        },
        walnut: {
          DEFAULT: '#7C5338',
          light: '#A57554',
          dark: '#523522',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(11, 15, 13, 0.04), 0 8px 24px -12px rgba(11, 15, 13, 0.08)',
        elevated: '0 2px 4px rgba(11, 15, 13, 0.05), 0 18px 42px -14px rgba(11, 15, 13, 0.14)',
        'dark-float': '0 18px 48px -16px rgba(0, 0, 0, 0.65)',
        'cta-green': '0 14px 32px -10px rgba(13, 125, 65, 0.5)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.03em',
        widest2: '0.22em',
      },
      animation: {
        'fade-in': 'fadeIn 0.45s ease-out',
        shimmer: 'shimmer 1.8s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
