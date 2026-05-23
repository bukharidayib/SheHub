import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          DEFAULT: '#E85D75',
          dark: '#C94A61',
          light: '#F5899D',
          50: '#FDF2F5',
          100: '#FAE0E6',
          200: '#F5C0CC',
          300: '#EF91A5',
          400: '#E85D75',
          500: '#D94466',
          600: '#C94A61',
          700: '#A03048',
          800: '#7A2438',
          900: '#5B1C2A',
        },
        plum: {
          DEFAULT: '#5B2A4A',
          light: '#7A3D65',
          dark: '#3D1C32',
          50: '#F7F0F4',
          100: '#EDD9E5',
          200: '#D9B0C9',
          300: '#BE82A8',
          400: '#9A5584',
          500: '#7A3D65',
          600: '#5B2A4A',
          700: '#4A2239',
          800: '#3D1C32',
          900: '#2D1526',
        },
        cream: {
          DEFAULT: '#FFF9F5',
          dark: '#F5EDE4',
        },
        lavender: {
          DEFAULT: '#C8B6FF',
          dark: '#A892F5',
          light: '#E4DAFF',
        },
        gold: {
          DEFAULT: '#F4B942',
          dark: '#D9A030',
          light: '#F8D080',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        syne: ['var(--font-syne)', 'sans-serif'],
        dm: ['var(--font-dm-sans)', 'sans-serif'],
        sans: ['var(--font-dm-sans)', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'rose-sm': '0 2px 8px rgba(232, 93, 117, 0.25)',
        'rose-md': '0 4px 20px rgba(232, 93, 117, 0.35)',
        'rose-lg': '0 8px 40px rgba(232, 93, 117, 0.4)',
        'plum-md': '0 4px 20px rgba(91, 42, 74, 0.25)',
        'plum-lg': '0 8px 40px rgba(91, 42, 74, 0.3)',
        glass: '0 8px 32px rgba(91, 42, 74, 0.12)',
        'glass-lg': '0 16px 64px rgba(91, 42, 74, 0.18)',
        'card-hover': '0 12px 40px rgba(91, 42, 74, 0.15)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #E85D75 0%, #5B2A4A 100%)',
        'gradient-brand-r': 'linear-gradient(135deg, #5B2A4A 0%, #E85D75 100%)',
        'gradient-soft': 'linear-gradient(135deg, #FFF9F5 0%, rgba(200,182,255,0.15) 100%)',
        'gradient-gold': 'linear-gradient(135deg, #F4B942 0%, #E85D75 100%)',
        'gradient-lavender': 'linear-gradient(135deg, #C8B6FF 0%, #E85D75 100%)',
        'gradient-hero':
          'radial-gradient(ellipse at top left, rgba(200,182,255,0.3) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(232,93,117,0.2) 0%, transparent 50%), linear-gradient(135deg, #FFF9F5 0%, #F5EDE4 100%)',
        'gradient-card': 'linear-gradient(145deg, rgba(255,255,255,0.9) 0%, rgba(255,249,245,0.7) 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'pulse-rose': 'pulseRose 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'slide-in-right': 'slideInRight 0.3s ease forwards',
        shimmer: 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseRose: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
