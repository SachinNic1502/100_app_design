# 📱 ScanSwift - Project Flow & Architecture

## 📖 Overview
High-speed OCR and PDF document scanner with real-time HUD and vault management.

---

## 🚀 Project Status: ✅ Fully Functional
- **Camera Integration**: Live view with flash and gallery import support.
- **Visual Feedback**: Real-time laser sweep animation via Moti.
- **Document Vault**: Persistent scan history with search and share capabilities.
- **PDF Engine**: High-fidelity PDF generation using Expo Print & Sharing.
- **OCR Logic**: Tactical extraction UI for data analysis simulation.

---

## Compass Application Flow
1. **Launch**: User enters via `/app/index.tsx` (Live Camera View).
2. **Scan**: Capture high-res photos with animated laser edge detection.
3. **Review**: Enter `/app/preview/[id].tsx` to apply filters (B&W, Doc) and extract OCR text.
4. **Vault**: Store and manage digital assets in `/app/history.tsx`.

---

## 📂 Screens & Routing (Expo Router)
- `/app/index.tsx`: Tactical Camera HUD + Live Scanner.
- `/app/history.tsx`: Document Vault & Asset Management.
- `/app/preview/[id].tsx`: Detail Analysis & OCR Extraction.

---

## 🎨 UI/UX Features (NativeWind + Moti)
- **High-Tech HUD**: Cyan-400 laser line animation, glowing status indicators.
- **Micro-Animations**: Staggered list entry via Moti, haptic scan feedback.
- **Vault Experience**: Blurred slate patterns with blueprint-style labels.

---

## 🛠️ Tech Stack
- **Framework**: Expo (SDK 55)
- **Styling**: NativeWind (Tailwind CSS)
- **Animations**: Moti / Reanimated
- **State**: Zustand + AsyncStorage
- **Media**: Expo Camera, Image Picker, Sharing, Print


