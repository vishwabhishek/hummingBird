/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#04433D',
          dark: '#022E2A',
          hover: '#033732',
        },
        deepTeal: {
          DEFAULT: '#013B4E',
          dark: '#013141',
        },
        mint: {
          DEFAULT: '#CAE3DA',
          light: '#E2F0EA',
          dark: '#B0D4C7',
        },
        cream: {
          DEFAULT: '#F4F4F1',
          light: '#FAFAF8',
          dark: '#EBEBE6',
        },
        emerald: {
          DEFAULT: '#4C9E82',
        },
        navy: {
          DEFAULT: '#072F3D',
        },
        charcoal: {
          DEFAULT: '#30343B',
          muted: '#516F90',
        }
      },
      fontFamily: {
        sans: ['"PP Neue Montreal"', 'PPNeueHummingbirdVariable', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        invert: ['PPNeueHummingbirdInvert', 'sans-serif'],
        mono: ['SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      maxWidth: {
        'hb-container': '1440px',
        'hb-content': '1280px',
        'hb-narrow': '1040px',
      },
      borderRadius: {
        'hb-pill': '9999px',
        'hb-card': '24px',
        'hb-sm': '8px',
      },
      boxShadow: {
        'hb-subtle': '0 2px 10px rgba(0, 0, 0, 0.04)',
        'hb-card': '0 12px 32px rgba(4, 67, 61, 0.06)',
        'hb-dropdown': '0 20px 40px rgba(0, 0, 0, 0.08)',
        'hb-hover': '0 20px 48px rgba(4, 67, 61, 0.12)',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        }
      }
    },
  },
  plugins: [],
}
