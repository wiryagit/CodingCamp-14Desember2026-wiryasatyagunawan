# Todo Life Dashboard

**Mini Project — RevoU Software Engineering Mini Course, Batch December 14th, 2026**

---

## Creator

**Wirya Satya Gunawan**

RevoU Software Engineering Mini Course — Batch December 14, 2026

---

## About This Project

This project was built as a mini project assignment for the **RevoU Software Engineering Mini Course**, Batch December 14th, 2026.

### How it was made

The entire development process was guided and assisted by **[Kiro AI](https://kiro.dev)**, Amazon's AI-powered software development agent. Kiro was used to:

- Write and refine the **requirements document** (`requirements.md`), capturing every feature as formal acceptance criteria.
- Produce the **design document** (`design.md`), defining the architecture, data structures, function signatures, and component layout.
- Generate the **task plan** (`tasks.md`), breaking the design into an ordered, dependency-aware set of implementation tasks.
- **Implement every task** — writing `index.html`, `css/style.css`, and `js/script.js` from scratch according to the spec.
- Run **acceptance verification** after each phase to confirm every requirement was satisfied before moving on.

The result is a fully functional, spec-driven browser application built entirely through AI-assisted software engineering — an intentional demonstration of how modern AI tooling fits into a structured development workflow. However, AI may provide innacurate or mistakes, therefore manual review and fixes were still done to ensure consistency and compliance with the rules or constraints given.

---

## What the Dashboard Contains

The app is a single-page personal productivity hub with four widgets, all running client-side with no backend required.

### 🕐 Greeting Widget
- Displays the **current time** (HH:MM:SS), updating every second.
- Displays the **current date** in a human-readable format (e.g., "Thursday, December 17, 2026").
- Shows a **time-of-day greeting**: Good Morning (05:00–11:59), Good Afternoon (12:00–17:59), Good Evening (18:00–20:59), or Good Night (21:00–04:59).
- Accepts a **custom name** — type your name and save it; the greeting becomes "Good Morning, [Name]". The name persists across refreshes.

### ⏱ Focus Timer
- A **25-minute Pomodoro-style countdown timer**.
- **Start**, **Stop**, and **Reset** controls with clear visual state feedback.
- Automatically stops and notifies you when time runs out.

### ✅ To-Do List
- **Add**, **edit**, **complete**, and **delete** tasks.
- **Duplicate prevention**: adding or editing a task to match an existing title (case-insensitive) is blocked with an inline error message.
- **Sort control**: choose between *Newest First* (default), *Oldest First*, or *A–Z* alphabetical order. Sorting only affects the display — the insertion order in storage is never altered.
- Completed tasks are visually distinguished (strikethrough).
- All tasks **persist in Local Storage** (`dashboard_tasks`) and survive page refreshes.

### 🔗 Quick Links
- Save your favourite websites as labelled buttons.
- Each link opens in a **new tab**.
- Links **persist in Local Storage** (`dashboard_links`) and survive page refreshes.
- Delete any link you no longer need.

---

## Technical Details

| Item | Detail |
|---|---|
| **Stack** | HTML, CSS, Vanilla JavaScript — no frameworks, no build tools |
| **Storage** | Browser `localStorage` — entirely client-side, no server required |
| **Files** | `index.html`, `css/style.css`, `js/script.js` |
| **Browser support** | Chrome, Firefox, Edge, Safari (modern versions) |
| **Local Storage keys** | `dashboard_tasks`, `dashboard_links`, `dashboard_name` |

---

## How to Run

1. Clone or download this repository.
2. Open `index.html` directly in any modern browser.
3. No installation, no build step, no server needed.

Alternatively, this site has been published via GitHub Pages. Visit **https://wiryagit.github.io/CodingCamp-14Desember2026-wiryasatyagunawan/** for a live preview without download or clone.

---

## Project Structure

```
todo-life-dashboard/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
└── .kiro/
    └── specs/
        └── todo-life-dashboard/
            ├── requirements.md
            ├── design.md
            └── tasks.md
```

---

## License

This project was created for educational purposes as part of the RevoU Software Engineering Mini Course curriculum.
