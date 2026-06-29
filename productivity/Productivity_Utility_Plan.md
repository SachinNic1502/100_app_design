# 🚀 Productivity & Utility Suite: Project Roadmap

This document outlines the setup, design system, and page architecture for the **Productivity & Utilities** category of applications based on the [100 App Ideas](file:///Users/apple/Sachin Project/100_app_design/app_list.md) list.

---

## 📅 Category Setup Details
- **Project Structure:** 15 Separate Standalone Applications
- **Framework:** [Expo](https://expo.dev/) (Managed Workflow)
- **Setup Date:** 2026-03-20
- **Status:** In Progress (14/15 Built)

---

## 🎨 Shared Design Library & Tech Stack

To achieve a **Premium UI/UX** with a consistent aesthetic across all productivity applications, the following shared tech stack will be used:

### 🎨 Design Tokens (Premium Palette)
- **Backgrounds:**
  - `Surface (Dark)`: `#0F172A` (Slate-900)
  - `Card (Glass)`: `rgba(30, 41, 59, 0.7)` with `backdrop-blur`
- **Primary Action (Vibrant):**
  - `Gradient Start`: `#3B82F6` (Blue-500)
  - `Gradient End`: `#8B5CF6` (Violet-500)
- **Success/Habits:**
  - `Emerald`: `#34D399`
- **Neutral (Typography):**
  - `Lead`: `#F8FAFC` (Slate-50)
  - `Muted`: `#94A3B8` (Slate-400)

### 📐 Typography (Google Fonts)
- **Header:** `Outfit_700Bold` - For navigation titles and headers.
- **SubHeader:** `Outfit_600SemiBold` - For section labels.
- **Body:** `Inter_400Regular` - For descriptions and small text.
- **Numbers/Monospace:** `JetBrainsMono_500Medium` - For timers and code snippets.

---

## 🏗 App Architecture (Per App)

Each of the 15 applications will follow a standard, scalable architecture:

```text
/src
  /components     # Reusable UI (Buttons, Cards, Inputs)
  /hooks          # Shared hooks (useTheme, useHaptics)
  /store          # Zustand global store for the app
  /navigation     # Expo Router (Typed Stack/Tabs)
  /screens        # Main application screens
  /assets         # Icons, Images, Fonts
```

---

## 🛠 Portfolio of Standalone Apps

Each app is initialized in its own directory using Expo.

| # | App Name | Status | Key Screens/Pages | Core UX Highlight |
|---|---|---|---|---|
| 1 | **ZenTask** | ✅ Done | Feed, Timer, Analytics, History | Staggered Task Entry, Pulsing Pomodoro |
| 2 | **FocusFlow** | ✅ Done | Dashboard, Sound Mixer, Config | Interactive Ambient Waveforms |
| 3 | **NoteNexus** | ✅ Done | Note List, AI Editor, Graph | Semantic Search Preview, Markdown Preview |
| 4 | **HabitHero** | ✅ Done | Habit Grid, Avatar, Leaderboard | Gamified Progress Bar, Floating Confetti |
| 5 | **ScanSwift** | ✅ Done | Camera, PDF Preview, OCR Result | Real-time Edge Detection, OCR Overlay |
| 6 | **PromptMaster** | ✅ Done | Library, Variable Editor, Export | Terminal Console & Live Logic Processing |
| 7 | **MindMapPro** | ✅ Done | Infinite Canvas, Node Editor | Smooth Panning/Zooming, Snap-to-Grid |
| 8 | **CalcSwift** | ✅ Done | Sci-Calc, Converter, History | Dynamic Unit Conversion Grid |
| 9 | **TimeTrax** | ✅ Done | Dashboard, Projects, History, Reports, Invoices | Professional Time-to-Billed Workflow |
| 10 | **CodeSnippet** | ✅ Done | Snippet Feed, Editor, Details | Terminal Slate & Syntax Glow |

| # | App Name | Status | Key Screens/Pages | Core UX Highlight |
|---|---|---|---|---|
| 11 | **DraftFlow** | ✅ Done | Zen Write, History, Export | Distraction-Free Typewriter UI |
| 12 | **FileVault** | ✅ Done | Unlock, Explorer, Decoy | Biometric Animation, Shimmer Loading |
| 13 | **MeetingMate** | ✅ Done | Meeting List, Record, Summary | Live Waveform Visualizer, AI Summary |
| 14 | **DailyDigest** | ✅ Done | Feed Summary, Source Manager | Skeleton Loading, "Morning Brief" UI |
| 15 | **TaskMesh** | ⏳ in progress | Graph View, Dependency, Roadmap | Dynamic Node-Link Force Layout |

---

## 🚀 Next Steps
1.  [x] **Build ZenTask**: Done.
2.  [x] **Build FocusFlow**: Done.
3.  [x] **Build NoteNexus**: Done.
4.  [x] **Build HabitHero**: Done.
5.  [x] **Build PromptMaster**: Done.
6.  [x] **Build MindMapPro**: Done.
7.  [x] **Build CalcSwift**: Done.
8.  [x] **Build TimeTrax**: Done.
9.  [x] **Build CodeSnippet**: Done.
10. [x] **Build DraftFlow**: Done.
11. [x] **Build FileVault**: Done.
12. [x] **Build MeetingMate**: Done.
13. [x] **Build DailyDigest**: Done.
14. [ ] **Build TaskMesh**: Initialize Dynamic Node-Link Graph Explorer for tasks.
