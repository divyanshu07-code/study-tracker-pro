<div align="center">

# Study Tracker Pro

**A calm, local-first study workspace for planning tasks, running Pomodoro focus cycles, and tracking study consistency.**

[![Live Workspace](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2e8463?style=for-the-badge)](https://divyanshu07-code.github.io/study-tracker-pro/)
[![Storage](https://img.shields.io/badge/Storage-IndexedDB%20%2B%20LocalStorage-1f4e3d?style=for-the-badge)](#privacy--data-portability)
[![Zero Backend](https://img.shields.io/badge/Architecture-Local--First%20Vanilla%20JS-0f2920?style=for-the-badge)](#tech-stack)

</div>

---

## Overview

**Study Tracker Pro** is a browser-based study planner and focus workspace designed to keep your next study step clear without accounts, tracking, or heavy frameworks. It combines task planning, a Pomodoro focus timer with real-time synthesized ambient audio, and visual completion analytics in a responsive light/dark interface.

🔗 **Live Workspace:** https://divyanshu07-code.github.io/study-tracker-pro/

---

## Key Features

### Task & Workflow Management
- **Dual Views:** Switch seamlessly between a structured **List View** and a drag-and-drop **Kanban Board** (`To do`, `In progress`, `Done`).
- **Rich Task Metadata:** Track due dates, subject tags, priority levels (`Low`, `Medium`, `High`), estimated focus sets, and nested **subtasks**.
- **Fast Filtering & Sorting:** Search by keyword, filter by subject or priority, and sort by due date or priority.
- **Overall Progress Tracking:** Live summary metrics (total tasks, completed tasks, study sessions, completion percentage) and an overall progress bar.

### Focus Timer & Synthesized Ambient Audio
- **Pomodoro Cycles:** Built-in **Focus (25m)**, **Short break (5m)**, and **Long break (15m)** modes with an animated SVG progress dial.
- **Real-Time Web Audio Engine:** Generates **White noise**, **Pink noise**, and a **Focus tone** directly in the browser using the Web Audio API — no external audio files required — paired with a volume slider and live `<canvas>` frequency visualizer.
- **Interactive Vanta Backdrop:** Subtle Three.js / Vanta Waves background inside the focus panel that adapts to light/dark themes, respects `prefers-reduced-motion`, and falls back gracefully to CSS when WebGL is unavailable.

### Study Analytics & Insights
- **5-Week Activity Heatmap:** Visualizes daily task completions over the past 35 days.
- **Weekly Completion Chart:** High-DPI HTML5 `<canvas>` chart showing tasks completed per day over the last seven days.
- **Study Insight & Recent Activity:** Surfaces study pattern insights alongside a chronological activity feed.

### Theme, Privacy & Data Portability
- **Light & Dark Themes:** Toggle between light and dark modes with persisted preference.
- **Local-First Persistence:** Stores tasks, history, session counts, and heatmap data asynchronously in **IndexedDB** (`NexusCoreDatabase`) with automatic `localStorage` fallback.
- **Export & Backup:** Export tasks to **CSV**, download a full **JSON** backup, or restore from a JSON backup file (with schema normalization on import).

---

## Tech Stack

| Layer | Implementation |
| --- | --- |
| **Markup & App Logic** | Semantic HTML5, Vanilla ES6+ JavaScript |
| **Styling & Design System** | Modular CSS (`tokens.css`, `base.css`, `styles.css`) with OKLCH color tokens and light/dark themes |
| **3D Timer Backdrop** | `vanta` + `three` bundled locally via `esbuild` (`vendor/vanta-init.js`) |
| **Audio & Charts** | Native Web Audio API & HTML5 `<canvas>` |
| **Persistence** | IndexedDB with `localStorage` fallback |
| **Local Dev Server** | Lightweight Node.js static server (`serve.mjs`) |

---

## Getting Started

### Option 1: Use Online
Open the live deployment directly in any modern browser:
👉 https://divyanshu07-code.github.io/study-tracker-pro/

### Option 2: Run Locally

1. **Clone the repository:**
   ```sh
   git clone https://github.com/divyanshu07-code/study-tracker-pro.git
   cd study-tracker-pro
   ```

2. **Open in browser or start the local static server:**
   - Open `index.html` directly in your browser, **or**
   - Run the included Node.js static server:
     ```sh
     npm start
     ```
     Then visit `http://127.0.0.1:4174`.

3. **Rebuild the Vanta backdrop bundle (optional):**
   The Vanta + Three.js runtime is already pre-bundled in `vendor/vanta-init.js` so no CDN or build step is required to run the app. If you modify `src/vanta-entry.js` or update dependencies, rebuild with:
   ```sh
   npm install
   npm run build:vanta
   ```

---

## Project Structure

```text
study-tracker-pro/
├── index.html              # Application markup, UI controls, and client-side logic
├── tokens.css              # Typography, spacing, and design tokens
├── base.css                # Base reset and accessible defaults
├── styles.css              # Component, layout, and light/dark theme styles
├── src/
│   └── vanta-entry.js      # Vanta Waves initialization, theme sync, reduced-motion handling
├── vendor/
│   └── vanta-init.js       # Pre-bundled Vanta + Three.js IIFE runtime
├── serve.mjs               # Zero-dependency Node.js static file server
├── package.json            # Scripts (start, build:vanta) and dependencies
├── THIRD-PARTY-NOTICES.md  # MIT license notices for Vanta and Three.js
└── README.md
```

---

## Privacy & Data Portability

All study data stays locally in your browser — nothing is sent to a backend server. Use **Back up data** in the top bar to save a JSON snapshot before clearing browser data or switching devices, and **Restore data** to import it back.

The interface loads Google Fonts (`Schibsted Grotesk`, `Instrument Sans`, `DM Mono`) when online and falls back to system fonts offline.

---

## Third-Party Licenses

Vanta and Three.js are distributed under the MIT License. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for full license text.

---

## Author

**Divyanshu** · Web Development Enthusiast
GitHub: [@divyanshu07-code](https://github.com/divyanshu07-code)
