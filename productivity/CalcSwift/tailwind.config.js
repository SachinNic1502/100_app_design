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
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
        },
        surface: '#FFFFFF',
        panel: '#F8FAFC',
        accent: '#8B5CF6',
        success: '#10B981',
        danger: '#EF4444',
        neutral: {
          lead: '#0F172A',
          body: '#475569',
          muted: '#94A3B8',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        outfit: ["Outfit_400Regular"],
        outfitSemi: ["Outfit_600SemiBold"],
        outfitBold: ["Outfit_700Bold"],
        inter: ["Inter_400Regular"],
        mono: ["JetBrainsMono_500Medium"],
      },
    },
  },
  plugins: [],
};
