/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: '#0F172A',
        card: 'rgba(30, 41, 59, 0.7)',
        primary: {
          start: '#3B82F6',
          end: '#8B5CF6',
        },
        success: '#34D399',
        neutral: {
          lead: '#F8FAFC',
          muted: '#94A3B8',
        }
      },
      fontFamily: {
        outfit: ['Outfit_700Bold'],
        outfitSemi: ['Outfit_600SemiBold'],
        inter: ['Inter_400Regular'],
        mono: ['JetBrainsMono_500Medium'],
      }
    },
  },
  plugins: [],
}
