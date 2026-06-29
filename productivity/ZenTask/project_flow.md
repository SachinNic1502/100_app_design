# 📱 ZenTask - Complete Project Flow & Architecture Spec

## 📖 Overview
ZenTask is a highly-focused, premium task manager that integrates the Pomodoro technique directly into your to-do list. The goal is to eliminate distractions using a minimalist dark-theme UI with fluid, gamified interactions that make completing tasks feel rewarding.

---

## 🧭 Application Core Flow
1. **Dashboard (Task Feed)**: Users view their daily tasks sorted by priority. A sticky "Add Task" input lives at the bottom.
2. **Focus Initiation**: Tapping a task's "Focus" button fades the screen into the Pomodoro Timer view.
3. **Deep Work Timer**: A minimalist, distraction-free screen with a large pulsing countdown ring. 
4. **Completion**: Swiping right on a task marks it as complete with a satisfying haptic sequence and an emerald highlight.
5. **Analytics**: Users can review their productivity streaks, daily completion rates, and focus hours in a clean graphing view.

---

## 📂 Screens & Routing (Expo Router)
- `/app/index.tsx` (Task Feed) - The main hub displaying the current to-do list and bottom input sheet.
- `/app/timer/[id].tsx` (Focus Timer) - A distinct screen dedicated to the Pomodoro countdown linked to a specific task ID.
- `/app/analytics.tsx` (History) - A summary screen tracking completed tasks and total focus time.

---

## 🧩 Component Architecture

### ✨ Shared UI Components (`/components/ui`)
- `GlassCard.tsx`: Reusable component giving a translucent, blurred background (`backdrop-blur`).
- `GradientButton.tsx`: Primary action button utilizing the Blue-500 to Violet-500 linear gradient.
- `NeoInput.tsx`: High-contrast transparent text input with a soft emerald glow on focus.
- `AppHeader.tsx`: Standard unified title bar matching the premium typography.

### 🎯 ZenTask-Specific Components (`/components/zentask`)
- `TaskItem.tsx`: The individual list item. Implements `react-native-reanimated` for horizontal swipe-to-complete gestures.
- `PomodoroDial.tsx`: The central timer visual. Uses `Moti` for a smooth breathing/pulsing animation during active focus states.
- `TaskEmptyState.tsx`: A visually pleasing "Inbox Zero" graphic utilizing Lucide icons.
- `StatWidget.tsx`: Small graphical blocks for the analytics page (e.g., "Hours Focused", "Tasks Completed").

---

## 🎭 Animations & UX Features (NativeWind + Moti + Reanimated)
1. **Staggered Entry**: Upon opening `/app/index.tsx`, the task list items stagger animate upwards (using Moti).
2. **Swipe-to-Complete**: Swiping a `TaskItem` reveals a glowing emerald checkmark underneath; upon release, the item shrinks and disappears, accompanied by vibration.
3. **Breathing Timer**: The `PomodoroDial` subtlely scales from 1.0 to 1.05 and back on an infinite loop, acting as a calming visual metronome.
4. **Haptics**: `expo-haptics` tied to task swipes, timer starts, and button presses.
5. **Dark Mode First**: UI relies on deep `Slate-900` backgrounds with `Slate-50` headers.

---

## 🗃️ Data Model & State Management

**Zustand Store:** `useZenTaskStore.ts`
- **Actions:** `addTask(title)`, `completeTask(id)`, `updateFocusTime(id, minutes)`, `deleteTask(id)`
- **Data Shape (`Task` interface):**
  \`\`\`typescript
  interface Task {
    id: string;
    title: string;
    isCompleted: boolean;
    focusTimeSpent: number; // in seconds
    createdAt: number;
  }
  \`\`\`
- **Persistence**: Hooked into \`AsyncStorage\` to maintain data gracefully across sessions.
