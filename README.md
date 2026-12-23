# Study Tracker Pro

A lightweight study workspace for planning tasks, running focus cycles, and reviewing completed work.

**Live workspace:** https://divyanshu07-code.github.io/study-tracker-pro/

## Features

- **Task List & Kanban Board:** Organize tasks with priorities, due dates, subject tags, estimated focus sets, subtasks, search, filtering, and drag-and-drop status updates.
- **Focus Timer & Ambient Audio:** Pomodoro timer with Focus, Short break, and Long break modes, optional sound alerts, and Web Audio API synthesized background sound (white noise, pink noise, focus tone) with a live visualizer.
- **Interactive Timer Backdrop:** Subtle Vanta waves in the focus timer panel, with a CSS fallback and `prefers-reduced-motion` support.
- **Analytics & History:** Study insight summary, five-week task activity heatmap, weekly completion chart, and recent activity log.
- **Light & Dark Theme:** Switch between light and dark themes with persisted preference.
- **Data Portability & Local Storage:** Local browser persistence via IndexedDB (with `localStorage` fallback), plus CSV export and JSON backup/restore.

## Run locally

Open `index.html` directly in a modern browser, or start the included local static server:

```sh
npm start
```

The Vanta and Three.js runtime is bundled locally in `vendor/vanta-init.js`, so the effect does not require a CDN connection. To restore packages and rebuild the bundled effect after changing `src/vanta-entry.js` or dependencies:

```sh
npm install
npm run build:vanta
```

Study data stays in your browser. Use **Back up data** to export a JSON copy before moving to another browser or device.

The interface uses Google Fonts when online and falls back to system fonts when unavailable.

## Project structure

- `index.html` — Application markup and client-side logic
- `tokens.css`, `base.css`, `styles.css` — Design tokens, base styles, and UI layout/theme styles
- `src/vanta-entry.js` & `vendor/vanta-init.js` — Vanta waves integration and bundled runtime
- `serve.mjs` — Lightweight Node.js static server for local development

## Third-party licenses

Vanta and Three.js are distributed under the MIT License. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## Author

Divyanshu · Web Development Enthusiast
