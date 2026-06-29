/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: '#020617', // Slate-950
        card: '#0F172A', // Slate-900
        accent: '#22D3EE', // Cyan-400
        laser: '#10B981', // Emerald-500
        primary: {
          start: '#0EA5E9',
          end: '#22D3EE',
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
