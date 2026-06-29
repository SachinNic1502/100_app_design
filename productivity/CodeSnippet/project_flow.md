# 📱 CodeSnippet - Project Flow & Architecture

## 📖 Overview
CodeSnippet is a high-fidelity code vault for developers. It allows you to save, categorize, and rapidly retrieve reusable code blocks with glowing syntax highlighting and one-tap copy functionality. Built with a "Terminal Slate" aesthetic, it prioritizes speed and professional code immersion.

---

## 🧭 Application Flow
1.  **Dashboard**: Search and filter your code snippets by title or language.
2.  **Add**: Syntax-aware editor to capture new code blocks with tags.
3.  **Details**: Full-screen high-fidelity code view with optimized syntax coloring.
4.  **Copy**: Instant "Copy to Clipboard" with haptic confirmation.

---

## 📂 Screens & Routing (Expo Router)
- **`/app/index.tsx` (Executive Feed)**
  - Searchable list of snippets with glowing previews.
- **`/app/add.tsx` (Syntax Editor)**
  - Dual-pane structural editor for capturing snippets.
- **`/app/[id].tsx` (Source Details)**
  - Professional deep-dive view with multi-color syntax highlighting.

---

## 🎨 UI/UX Features (NativeWind + Moti)
- **Terminal Slate Aesthetic**: Deep Obsidian backgrounds with glowing Amber and Emerald accents.
- **Glowing Syntax Highlighter**: Custom regex-driven engine for professional code visualization.
- **Tactile Copy Workflow**: Haptic-driven one-tap capture for rapid deployment.
- **Responsive Balanced Grid**: Transitions between mobile feeds and high-density desktop grids.
- **Simple English UI**: Straightforward labels like "Save New Code," "Get Source," and "Your Vault."

---

## 🗃️ State Management Approach
- **`useSnippetStore.ts`**: Persistent Zustand store for all code blocks and favorites.
- **`Sync Engine`**: Automatic local persistence via AsyncStorage for offline-first reliability.
- **`useHaptics.ts`**: Unified trigger engine for physical interaction and event confirmation.

---
**Status: ✅ Done**
