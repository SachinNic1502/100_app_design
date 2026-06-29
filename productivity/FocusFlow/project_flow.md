# 📱 FocusFlow - Project Flow & Architecture

## 📖 Overview
Ambient soundscape mixer for deep work.

---

## 🧭 Application Flow
1. **Launch**: User enters through `/app/index.tsx` natively routed by Expo.
2. **Core Loop**: Focuses heavily on rapid interaction.
3. **Data Persistance**: Local-first `Zustand` store asynchronously backed by `AsyncStorage`.

---

## 📂 Screens & Routing (Expo Router)
- /app/index.tsx (Mixer Dashboard)\n- /app/presets.tsx (Saved Mixes)

---

## 🎨 UI/UX Features (NativeWind + Moti)
- **Shared Components Used**: `GlassCard`, `GradientButton`, `NeoInput` (from `components/ui`).
- **Unique App Signatures**: Interactive vertical slider bars, Ripple animations.
- **Typography**: Uses `Outfit_700Bold` for primary headers, `Inter` for body, and `JetBrainsMono` for technical data.

---

## 🗃️ State Management Approach
- `useFocusFlowStore.ts`: Core Zustand store to manage local data across the aforementioned screens.
- `useUIStore.ts`: Shared store to handle theme changes or global modals.
