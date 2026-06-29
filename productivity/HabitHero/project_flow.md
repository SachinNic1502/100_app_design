# 📱 HabitHero - Project Flow & Architecture

## 📖 Overview
Gamified habit tracker with RPG progression.

---

## 🧭 Application Flow
1. **Launch**: User enters through `/app/index.tsx` natively routed by Expo.
2. **Core Loop**: Focuses heavily on rapid interaction.
3. **Data Persistance**: Local-first `Zustand` store asynchronously backed by `AsyncStorage`.

---

## 📂 Screens & Routing (Expo Router)
- /app/index.tsx (Habit Grid)\n- /app/avatar.tsx (Hero Stats)

---

## 🎨 UI/UX Features (NativeWind + Moti)
- **Shared Components Used**: `GlassCard`, `GradientButton`, `NeoInput` (from `components/ui`).
- **Unique App Signatures**: Floating confetti, Haptic feedback, Level-up animations.
- **Typography**: Uses `Outfit_700Bold` for primary headers, `Inter` for body, and `JetBrainsMono` for technical data.

---

## 🗃️ State Management Approach
- `useHabitHeroStore.ts`: Core Zustand store to manage local data across the aforementioned screens.
- `useUIStore.ts`: Shared store to handle theme changes or global modals.
