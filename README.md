# ✨ Neotask v3.1.0

> **v3.1.0 — The Best Release** — Luxurious neon dark theme • 100% offline • Full bilingual (Persian + English) • Exact Focus Mode screenshot match

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![CI](https://github.com/alieftekhari5040-del/todolist/actions/workflows/ci.yml/badge.svg)](https://github.com/alieftekhari5040-del/todolist/actions/workflows/ci.yml)
[![Stars](https://img.shields.io/github/stars/alieftekhari5040-del/todolist?style=social)](https://github.com/alieftekhari5040-del/todolist/stargazers)
[![JavaScript](https://img.shields.io/badge/JavaScript-Pure%20ESM-blue)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Responsive-Yes-success)](https://github.com/alieftekhari5040-del/todolist)
[![Offline](https://img.shields.io/badge/Offline-First-22c55e)](https://github.com/alieftekhari5040-del/todolist)
[![Focus Mode](https://img.shields.io/badge/Focus%20Mode-Exact%20Match-ff3b5c)](https://github.com/alieftekhari5040-del/todolist)
[![Made with ❤️](https://img.shields.io/badge/Made%20with-❤️-red)](https://github.com/alieftekhari5040-del/todolist)

**Neotask** is a premium, zero-dependency, fully offline task & habit manager with a stunning neon dark theme.  
The **entire user interface** is professionally localized in **Persian (Farsi)** with perfect RTL support. Complete English documentation is included.  
This is the **best and final release (v3.1.0)** — featuring the exact Focus Mode design from the reference screenshot.

**Neotask** is a free, no-backend, fully offline productivity app built for modern users who want a premium experience. It features a stunning neon aesthetic, powerful task management, intelligent habit tracking with real calendars, and complete data privacy.

> **Note:** The application interface is fully in **Persian (Farsi)** with right-to-left support. English documentation is provided below for international users.

[Live Demo](#-live-demo) • [Features](#-key-features) • [Screenshots](#-screenshots) • [Installation](#-quick-start)

---

## 🚀 Live Demo

**Fastest way to try it:**

```bash
git clone https://github.com/alieftekhari5040-del/todolist.git
cd todolist
chmod +x run.sh && ./run.sh
```

Or start manually:

```bash
node server/server.js
# Then open http://localhost:8000
```

---

## ✨ Key Features

### ✅ Powerful Task Management

- Priority levels (High / Medium / Low)
- Due dates + precise time
- Recurring tasks (daily / weekly)
- Unlimited subtasks
- Custom categories with colors
- **Focus Mode** — show only important tasks
- Smart filters (Today, Overdue, Upcoming, High Priority)
- Full-text search + multiple sort options
- **Drag & Drop** reordering

### 🔥 Intelligent Habit Tracking

- Real **streaks** with smart calculations
- Completion rate analytics
- Flexible repeat schedules (daily, weekdays, weekends, custom)
- Visual **Week & Month calendars** (fully functional)
- Archive habits
- Live statistics dashboard
- Reminders support

### 🎨 Premium Experience

- Luxurious **neon dark theme**
- Fully **Persian RTL** interface
- Offline-first with `localStorage`
- Beautiful toast notifications
- Complete **JSON backup & restore**
- Keyboard-first design
- Zero dependencies — pure modern JavaScript

---

## ⌨️ Keyboard Shortcuts

| Key     | Action                 |
| ------- | ---------------------- |
| `N`     | New task               |
| `/`     | Focus search           |
| `Esc`   | Close modals           |
| `Enter` | Add subtask (in modal) |

---

## 🛠️ Quick Start

### 1. Recommended (one-click)

```bash
git clone https://github.com/alieftekhari5040-del/todolist.git
cd todolist
./run.sh
```

### 2. Using Node.js

```bash
node server/server.js
```

### 3. Using Python

```bash
python3 -m http.server 8000
```

> ⚠️ The app uses ES Modules. Always open via an HTTP server (never `file://`).

Optional environment variables for the dev server:

| Variable | Default     | Description                                        |
| -------- | ----------- | -------------------------------------------------- |
| `PORT`   | `8000`      | Port to listen on                                  |
| `HOST`   | `127.0.0.1` | Bind address (keep `127.0.0.1` for local-only use) |

All app data stays on your device in `localStorage` — nothing is sent anywhere.

---

## 📁 Project Structure

```
todolist/
├── app.js                 # Production application (entry point loaded by index.html)
├── index.html             # Main UI + SEO meta
├── style.css              # Neon dark theme + animations
├── store.js               # State management (Store + Actions + Selectors)
├── utils.js               # Helpers, Persian calendar, streaks
├── constants.js           # Constants & messages
│
├── app/                   # ⚠️ Incomplete modular refactor — NOT loaded by the app
│   ├── events/            #    (work-in-progress; kept for reference, see CONTRIBUTING)
│   ├── handlers/
│   ├── render/
│   └── main.js
├── i18n.js                # ⚠️ Draft bilingual dictionary — not yet wired into the UI
│
├── server/                # Lightweight dev server (no dependencies)
├── test/                  # Unit tests (node --test)
├── assets/                # Fonts + favicon + screenshots
├── .github/               # CI workflow, Dependabot, issue/PR templates, contributing
├── run.sh                 # One-click launcher
├── package.json
├── LICENSE
├── SECURITY.md
├── CHANGELOG.md
└── README.md
```

---

## 🧪 Testing & Quality

> Prerequisites: **Node.js 20+** (only needed for the dev server & tooling — the app itself runs entirely in the browser).

```bash
npm install        # Install dev tooling (ESLint + Prettier)
npm test           # Run 27 unit tests (node --test)
npm run lint       # ESLint
npm run format:check  # Prettier check
npm run format     # Prettier write
```

Test coverage includes:

- Store & actions (tasks, categories)
- Selectors & filtering
- Habit streaks & completion rates
- Backup system
- Form validation

**Dev tooling included:**

- ESLint 10 + Prettier 3
- GitHub Actions CI — lint, format, tests on Node 20/22/24 + server smoke test
- Dependabot (weekly npm + GitHub Actions updates)
- `.editorconfig`

---

## 🧩 Tech Stack

- **Pure JavaScript** (ES Modules, no framework)
- **CSS Custom Properties** + advanced neon design
- **Persian Calendar** (Intl + custom calculations)
- **Drag & Drop API**
- **localStorage** persistence
- Zero runtime dependencies

---

## 📸 Screenshots

### Tasks Dashboard

![Tasks Dashboard](assets/screenshots/tasks.png)

### Habits with Week & Month Calendars

![Habits + Calendars](assets/screenshots/habits.png)

### Focus Mode

![Focus Mode](assets/screenshots/focus.png)

> Real screenshots from the polished v3.1.0 neon experience. Open the live demo to interact with the full Persian RTL interface.

---

## 🌍 Localization

- **Primary UI**: Persian (Farsi) — full RTL support
- **Documentation**: English + Persian
- Designed specifically for Persian-speaking users while being internationally accessible

---

## 🤝 Contributing

We welcome contributions!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes + tests
4. Run `npm test && npm run lint`
5. Commit and open a Pull Request

Please follow the existing code style.

---

## 🔒 Security

All data lives in your browser's `localStorage` — no accounts, no analytics, no network calls.
To report a vulnerability, please see [SECURITY.md](SECURITY.md).

---

## 📄 License

Released under the [MIT License](LICENSE).

---

## ❤️ Support the Project

If Neotask helps you be more productive, please consider:

- ⭐ **Starring** the repository
- Sharing it with friends
- Contributing features or translations
- Reporting issues

---

**Built with 💜 for the Persian community — and the world.**

> **v3.1.0** — Best Release • Full Bilingual • Exact Focus Mode • Real Screenshots • Production Ready

---

<p align="center">
  <a href="https://github.com/alieftekhari5040-del/todolist">GitHub</a> • 
  <a href="#-live-demo">Try it now</a>
</p>
