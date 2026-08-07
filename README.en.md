# ✨ Neotask v3.1.0

> Smart, beautiful task and habit manager with a luxurious neon dark theme.  
> 100% client-side • Offline-first • Privacy-first • Built for Persian users (with full English documentation)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/alieftekhari5040-del/todolist?style=social)](https://github.com/alieftekhari5040-del/todolist/stargazers)
[![JavaScript](https://img.shields.io/badge/JavaScript-Pure%20ESM-blue)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Responsive-Yes-success)](https://github.com/alieftekhari5040-del/todolist)
[![Offline](https://img.shields.io/badge/Offline--First-22c55e)](https://github.com/alieftekhari5040-del/todolist)
[![No Backend](https://img.shields.io/badge/No%20Backend-Required-purple)](https://github.com/alieftekhari5040-del/todolist)

**Neotask** is a premium-grade, zero-dependency productivity application featuring a stunning neon aesthetic, powerful task management, intelligent habit tracking with real interactive calendars, and complete data ownership.

> **UI Language:** The application interface is **fully in Persian (Farsi)** with professional right-to-left support.  
> English users can still enjoy the full functionality — documentation is available in English.

[🚀 Live Demo](#-live-demo) • [✨ Features](#-key-features) • [📸 Screenshots](#-screenshots) • [🛠️ Quick Start](#-quick-start)

---

## 🚀 Live Demo

Get started in seconds:

```bash
git clone https://github.com/alieftekhari5040-del/todolist.git
cd todolist
chmod +x run.sh && ./run.sh
```

Manual start:

```bash
node server/server.js
# Open http://localhost:8000
```

---

## ✨ Key Features

### ✅ Advanced Task Management

- Three priority levels with visual indicators
- Due dates with time precision
- Recurring tasks (daily & weekly)
- Unlimited nested subtasks
- Color-coded custom categories
- **Focus Mode** — filter to only high-priority / urgent tasks
- Smart quick filters (Today, Overdue, Upcoming, High Priority)
- Powerful search + multiple sorting options
- Smooth **Drag & Drop** support

### 🔥 Intelligent Habit Tracking

- Accurate **streak** calculation
- Completion rate analytics
- Flexible scheduling (daily, weekdays, weekends, or custom days)
- Fully functional **Week Calendar** and **Month Calendar**
- Archive & restore habits
- Rich live statistics
- Optional reminders

### 🎨 Premium UX

- Stunning **neon dark theme** (luxury feel)
- Native Persian RTL experience
- Beautiful animated toasts
- Complete **JSON backup & restore**
- Keyboard shortcuts throughout
- Auto-save with `localStorage`
- Zero external dependencies

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action                     |
| -------- | -------------------------- |
| `N`      | Create new task            |
| `/`      | Focus search bar           |
| `Esc`    | Close any open modal       |
| `Enter`  | Add subtask while in modal |

---

## 🛠️ Quick Start

### Recommended (one command)

```bash
git clone https://github.com/alieftekhari5040-del/todolist.git
cd todolist
./run.sh
```

### Using Node

```bash
node server/server.js
```

### Using any static server

```bash
python3 -m http.server 8000
# or npx serve
```

> The app uses modern ES Modules. Please serve it over HTTP (not `file://`).

---

## 📁 Project Structure

```
todolist/
├── app.js                 # Main production app (clean 887-line version)
├── index.html             # Application shell + SEO
├── style.css              # Neon theme + responsive design
├── store.js               # State management (pure JS)
├── utils.js               # Persian date, streak, validation helpers
├── constants.js           # All labels & configuration
│
├── app/                   # Modular architecture (ready for extension)
│   ├── events/ handlers/ render/
│
├── server/                # Lightweight Node dev server
├── test/                  # Unit tests (node:test)
├── assets/                # Fonts + assets
├── .github/               # Professional GitHub templates + CI
├── run.sh
├── package.json
└── README.md (this file)
```

---

## 🧪 Quality & Tooling

```bash
npm test
npm run lint
npm run format
```

Includes:

- Comprehensive unit tests (store, habits, utils, backup)
- ESLint 10 + Prettier 3
- GitHub Actions CI — lint, format, tests on Node 20/22/24 + server smoke test
- Dependabot (weekly npm + GitHub Actions updates)

> Node.js 20+ is required for the dev tooling only; the app itself is 100% browser-side.

---

## 🧩 Technology

- Pure modern JavaScript (ESM, no frameworks)
- Advanced CSS with custom properties (neon effects)
- Persian calendar support
- Native Drag & Drop + localStorage
- Extremely lightweight (~30KB total)

---

## 📸 Screenshots

### Tasks Dashboard

![Tasks Dashboard](assets/screenshots/tasks.png)

### Habits with Week & Month Calendars

![Habits + Calendars](assets/screenshots/habits.png)

### Focus Mode

![Focus Mode](assets/screenshots/focus.png)

> Real screenshots from the polished v3.1.0 experience. Open the live demo to interact with the full neon interface.

---

## 🌍 Localization

- **UI**: Fully localized in **Persian (Farsi)** with excellent RTL layout
- **Docs**: Professional English + Persian
- Built with Persian-speaking users in mind while remaining internationally usable

---

## 🤝 Contributing

Contributions are welcome!

1. Fork this repository
2. Create your branch (`git checkout -b feature/cool-thing`)
3. Write clean code + add tests where appropriate
4. Run `npm test && npm run lint`
5. Open a Pull Request

Please respect the existing code style and neon aesthetic.

---

## 📄 License

[MIT License](LICENSE) — free for personal and commercial use.

---

## ❤️ Support & Appreciation

If Neotask makes you more productive, please:

- ⭐ Star the repository
- Share it with friends and colleagues
- Open issues or pull requests
- Help translate or improve documentation

---

**Crafted with 💜 for productivity enthusiasts worldwide.**

> Version 3.1.0 — Clean • Professional • Production-ready

<p align="center">
  <a href="https://github.com/alieftekhari5040-del/todolist">View on GitHub</a> • 
  <a href="#-live-demo">Try the demo</a>
</p>
