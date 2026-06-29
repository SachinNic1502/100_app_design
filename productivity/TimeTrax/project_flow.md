# 📱 TimeTrax - Project Flow & Architecture

## 📖 Overview
TimeTrax is a professional time tracking tool. It helps you track work hours, see where your time goes, and create invoices to get paid. Built with a clean "Deep Obsidian" look, it focuses on simple, distraction-free productivity.

---

## 🧭 Application Flow
1.  **Home**: Start and stop the timer to track your work.
2.  **Projects**: Create and manage different things you work on.
3.  **History**: See a list of all your past work sessions.
4.  **Charts**: View graphs and bars showing your time by project.
5.  **Invoices**: Calculate how much to bill clients and create invoices.

---

## 📂 Screens & Routing (Expo Router)
- **`/app/index.tsx` (Dashboard)**
  - Simple timer, project selector, and weekly total hours.
- **`/app/projects.tsx` (Your Projects)**
  - Add and manage clients/projects with custom colors.
- **`/app/history.tsx` (Saved History)**
  - Grouped list of all past tracking sessions.
- **`/app/reports.tsx` (Time Charts)**
  - Visual breakdown of time by project and total hours.
- **`/app/invoices.tsx` (Billing Hub)**
  - Calculate unbilled time and generate professional invoices.

---

## 🎨 UI/UX Features (NativeWind + Moti)
- **Simple English UI**: No complex terms. Uses words like "Start Timer," "History," and "Get Paid."
- **Professional Grid**: A clean, modern layout with high-fidelity executive cards.
- **Slate & Sky Theme**: Deep Slate-950 background with Sky-Blue for actions and Emerald for money.
- **Animated Charts**: Smooth progress bars and spring-based entry animations.
- **Tactile Feedback**: Haptic vibrations for every start, stop, and navigation tap.

---

## 🗃️ State Management Approach
- **`useTimeStore.ts`**: Handles starting/stopping timers, saving logs, and project data.
- **`Persistence`**: Saves all data automatically so you never lose your work history.
- **`Zustand`**: A fast, reliable way to keep the app synchronized across all screens.

---
**Status: ✅ Done**
