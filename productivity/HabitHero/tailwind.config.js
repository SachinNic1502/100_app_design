/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {

    extend: {
      colors: {
        surface: '#FFFBF7', // Sunlight White
        card: '#FFFFFF',    // Crisp White Card
        primary: {
          start: '#F59E0B', // Energetic Amber
          end: '#F43F5E',   // Action Rose
        },
        success: '#14B8A6', // Heroic Teal
        accent: '#8B5CF6',  // Mastery Violet
        neutral: {
          lead: '#0F172A',  // Sharp Slate-900
          muted: '#64748B',  // Slate-500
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
