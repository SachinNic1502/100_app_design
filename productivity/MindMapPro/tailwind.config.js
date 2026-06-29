/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: '#FFFFFF', // Crisp White
        card: 'rgba(255, 255, 255, 0.8)', // White Glass
        primary: {
          blue: '#2563EB',
          emerald: '#059669',
          amber: '#D97706',
          indigo: '#4F46E5',
        },
        success: '#10B981',
        neutral: {
          lead: '#0F172A', // Deep Slate Text
          muted: '#64748B', // Slate-500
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
