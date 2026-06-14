import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#AEEA00',
          light: '#F3FFCE',
          dark: '#253137',
        },
        neutral: {
          text: '#19191F',
          bg: '#FFFFFF',
          surface: '#DEE1E6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        pill: '999px',
        input: '8px',
      },
      boxShadow: {
        card: '0 2px 12px 0 rgba(25,25,31,0.07)',
        phone: '0 24px 64px 0 rgba(25,25,31,0.18)',
      },
    },
  },
  plugins: [],
}

export default config
