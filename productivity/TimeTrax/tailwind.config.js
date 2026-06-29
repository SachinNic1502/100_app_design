/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
          950: '#082F49',
        },
        surface: {
          900: '#0F172A',
          950: '#020617',
        },
        accent: {
          emerald: '#10B981',
          indigo: '#6366F1',
          rose: '#F43F5E',
        }
      },
      fontFamily: {
        outfit: ['Outfit_400Regular'],
        outfitSemi: ['Outfit_600SemiBold'],
        outfitBold: ['Outfit_700Bold'],
        inter: ['Inter_400Regular'],
        mono: ['JetBrainsMono_500Medium'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
      }
    },
  },
  plugins: [],
};
