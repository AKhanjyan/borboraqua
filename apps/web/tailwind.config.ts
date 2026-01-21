import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Figma Design Tokens
        primary: {
          DEFAULT: '#1AC0FD',
          light: '#00D1FF',
          dark: '#0F172A',
        },
        secondary: '#FFFFFF',
        accent: {
          DEFAULT: '#00D1FF',
          light: '#6CD5FF',
        },
        text: {
          DEFAULT: '#0F172A',
          secondary: '#94A3B8',
          tertiary: '#64748B',
        },
        border: {
          DEFAULT: '#E2E8F0',
          light: '#EEEEEE',
        },
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#3B82F6',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['var(--font-montserrat)', 'Montserrat', 'system-ui', '-apple-system', 'sans-serif'],
        montserrat: ['var(--font-montserrat)', 'Montserrat', 'system-ui', '-apple-system', 'sans-serif'],
        inter: ['var(--font-inter)', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'card': '24px',
        'button': '34px',
        'feature': '37px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
};

export default config;

