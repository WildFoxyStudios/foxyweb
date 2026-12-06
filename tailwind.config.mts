import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        fox: {
          orange: '#FF6B35',
          dark: '#1A1A2E',
          darker: '#0F0F1A',
          accent: '#FF8C42',
          light: '#FFB366',
        }
      },
    },
  },
  plugins: [],
}
export default config

