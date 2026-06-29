/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: '#F8FAFC', // Studio White
        card: '#FFFFFF',    // Crisp White Card
        primary: {
          start: '#4F46E5', // Professional Indigo
          end: '#0EA5E9',   // Tech Sky Blue
        },
        success: '#10B981',
        accent: '#6366F1',
        neutral: {
          lead: '#0F172A',  // Sharp Slate-900 for text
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
