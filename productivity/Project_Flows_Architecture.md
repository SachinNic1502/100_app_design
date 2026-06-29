# 📱 Productivity Suite: Comprehensive Flow & UI Architecture

This document defines the exact screen flows, navigation structures (Expo Router), and UI breakdown for every one of the 15 standalone applications. 

---

## 🏗 1. Shared UI Component Library (The Foundation)
To quickly scale these 15 applications, they will rely on a shared set of standardized **NativeWind UI components** built on top of our premium tokens:
*   `GlassCard`: Translucent background `rgba(30, 41, 59, 0.7)` with `backdrop-blur` and an ultra-thin subtle border.
*   `GradientButton`: Uses the Blue-500 to Violet-500 linear gradient map. Moti scale-on-press interaction.
*   `GhostButton`: Slate border, Slate-400 text, slight opacity shift on press.
*   `NeoInput`: High-contrast dark input with focused rings using the Emerald success color.
*   `ScreenHeader`: Shared header layout with high-contrast `Outfit_700Bold` typography and a Lucide icon action button.

---

## 🧭 2. App-by-App User Flow & Page Hierarchy

### 1️⃣ ZenTask (Focus Task Manager)
*   **Flow:** View active tasks -> Start focus session -> Review completion metrics.
*   **Pages:**
    *   `/app/index.tsx`: **Task Feed** (Staggered animated list, quick-add input).
    *   `/app/timer.tsx`: **Pomodoro Mode** (Pulsing Moti circles, blurred background, large JetBrains Mono timer).
    *   `/app/analytics.tsx`: **History** (Productivity streaks, time graphed).
*   **Unique UI:** Swipe-to-complete (Emerald background fill) using Reanimated.

### 2️⃣ FocusFlow (Ambient Soundscape)
*   **Flow:** Select environment -> Adjust individual stems/tracks -> Play in background.
*   **Pages:**
    *   `/app/index.tsx`: **Mixer Dashboard** (Grid of glass buttons for rain, cafe, fire, etc.).
    *   `/app/presets.tsx`: **Saved Mixes** (List of user's favorite sound layers).
*   **Unique UI:** Interactive vertical slider bars (volume) with wave/ripple animations.

### 3️⃣ NoteNexus (AI-Assisted Markdown)
*   **Flow:** Browse vault -> Write/Edit -> Semantic graph connections.
*   **Pages:**
    *   `/app/index.tsx`: **Note List** (Search bar, sorted chronologically).
    *   `/app/editor/[id].tsx`: **Zen Editor** (Distraction-free markdown renderer).
    *   `/app/graph.tsx`: **Network View** (Visualizing tag links).
*   **Unique UI:** Typewriter focus mode (scrolls text to center).

### 4️⃣ HabitHero (Gamified Progression)
*   **Flow:** View daily habits -> Check off -> See avatar progress.
*   **Pages:**
    *   `/app/index.tsx`: **Habit Grid** (Card grid showing current status).
    *   `/app/avatar.tsx`: **Hero Stats** (Level, exp points, badges).
*   **Unique UI:** Floating confetti and heavy haptic feedback on completion.

### 5️⃣ ScanSwift (OCR & PDF Utility)
*   **Flow:** Open camera -> Crop bounds -> Extract text/PDF.
*   **Pages:**
    *   `/app/index.tsx`: **Camera Scanner** (Live view with edge detection bounds).
    *   `/app/preview/[id].tsx`: **Review & Extract** (Highlight text over image).
*   **Unique UI:** Laser scanning overlay animation (CSS/Reanimated).

### 6️⃣ PromptMaster (AI Context Library)
*   **Flow:** Library -> Select Prompt -> Fill Variables -> Copy.
*   **Pages:**
    *   `/app/index.tsx`: **Library** (Categorized cards: Code, Writing, Business).
    *   `/app/editor/[id].tsx`: **Variable Form** (Input fields generated from `{variables}`).
*   **Unique UI:** satisfying "Copied to Clipboard" toast popping from the bottom.

### 7️⃣ MindMapPro (Visual Brainstorming)
*   **Flow:** Infinite Canvas -> Spawn Nodes -> Link.
*   **Pages:**
    *   `/app/index.tsx`: **Projects** (Thumbnails of maps).
    *   `/app/canvas/[id].tsx`: **Infinite Canvas** (Pan/Zoom interface).
*   **Unique UI:** Bezier curve linking logic with snap-to-grid forces.

### 8️⃣ CalcSwift (Supercharged Calculator)
*   **Flow:** Standard numbers -> Swipe for Scientific -> Live currency/unit tabs.
*   **Pages:**
    *   `/app/index.tsx`: **Keypad** (Large hit areas, instantly responsive).
    *   `/app/conversions.tsx`: **Live Grid** (Grid of active conversions changing as you type).
*   **Unique UI:** Number rolling animation (`Moti` rolling text effect).

### 9️⃣ TimeTrax (Freelance Time Logging)
*   **Flow:** Start clock -> Select client -> Stop & generate invoice.
*   **Pages:**
    *   `/app/index.tsx`: **Active Timer/Logs**.
    *   `/app/clients.tsx`: **Client Database**.
    *   `/app/invoice/[id].tsx`: **Invoice Preview** (Export to PDF).
*   **Unique UI:** Neon ring progress indicator tracking hours vs daily goal.

### 🔟 CodeSnippet (Quick Code Vault)
*   **Flow:** Browse tags -> Copy snippet.
*   **Pages:**
    *   `/app/index.tsx`: **Feed** (Expandable code block cards).
    *   `/app/add.tsx`: **Syntax Editor** (Monaco/Prism lite highlighter).
*   **Unique UI:** Code syntax highlighting theme matching our dark tokens.

### 11. DraftFlow (Distraction Free Writer)
*   **Flow:** New Draft -> pure screen -> Auto-saves.
*   **Pages:**
    *   `/app/index.tsx`: **File Cabinet**.
    *   `/app/write.tsx`: **Canvas** (No UI, just text, fade UI in on tap).
*   **Unique UI:** "Typing only" mode where previous paragraphs fade slightly.

### 12. FileVault (Encrypted Local Storage)
*   **Flow:** Lock screen -> File Explorer -> Hidden/Decoy mode.
*   **Pages:**
    *   `/app/index.tsx`: **Biometric Unlock** (FaceID/PIN).
    *   `/app/vault.tsx`: **Grid/List Explorer**.
*   **Unique UI:** Skewed entering/unlocking animation representing "opening a safe".

### 13. MeetingMate (Transcribe & Summarize)
*   **Flow:** Record audio -> Processing -> View transcript & key bullets.
*   **Pages:**
    *   `/app/index.tsx`: **Timeline**.
    *   `/app/record.tsx`: **Live Visualizer**.
    *   `/app/summary/[id].tsx`: **TL;DR View**.
*   **Unique UI:** Real-time audio waveform powered by Reanimated.

### 14. DailyDigest (RSS/News Aggregator)
*   **Flow:** Morning brief -> Read Article -> Bookmark.
*   **Pages:**
    *   `/app/index.tsx`: **Briefing** (Carousel of top 5 headlines).
    *   `/app/feed.tsx`: **Chronological Scroll**.
*   **Unique UI:** Premium skeleton loaders ("shimmering" effect) for fetching feeds.

### 15. TaskMesh (Dependency To-Do)
*   **Flow:** Grid view -> Link task B to task A -> Visual roadmap.
*   **Pages:**
    *   `/app/index.tsx`: **Mesh View** (Force-directed graph of dependencies).
    *   `/app/list.tsx`: **Standard List** (Fallback view).
*   **Unique UI:** Nodes turn glowing emerald when their dependencies are cleared.

---

## 🗃 3. Universal State Strategy
Every app will implement **Zustand** using a robust standard:
1.  `uiStore.ts`: Controls global UI elements (modals, sheets, toast notifications).
2.  `dataStore.ts`: Controls the core business logic (Tasks, Notes, Settings).
3.  **Persist Middleware:** Uses `AsyncStorage` to ensure 100% offline-first capabilities.
