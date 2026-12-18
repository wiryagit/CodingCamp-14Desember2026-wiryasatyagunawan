# Implementation Plan: Todo List Life Dashboard

## Overview

Build a client-side personal productivity dashboard in plain HTML, CSS, and vanilla JavaScript. The implementation is split into eight groups: project scaffolding, CSS foundation, greeting widget, focus timer, to-do list, quick links, initialization wiring, and browser/responsive verification. All leaf subtasks are listed in the dependency graph; parent tasks group them for readability only.

## Tasks

- [x] 1. Set up project file structure
  - [ ] 1.1. Create `css/` directory and empty `css/style.css` file
  - [ ] 1.2. Create `js/` directory and empty `js/script.js` file
  - [ ] 1.3. Write the `index.html` skeleton: `<!DOCTYPE html>`, `<head>` with charset, viewport meta, `<link>` to `css/style.css`, and `<script defer>` to `js/script.js`
  - [ ] 1.4. Add four widget sections inside `<main class="dashboard-grid">`: `.widget-greeting`, `.widget-timer`, `.widget-links`, `.widget-todo`; include all required `id` hooks (`#greeting-text`, `#clock-display`, `#date-display`, `#timer-display`, `#btn-start`, `#btn-stop`, `#btn-reset`, `#task-input`, `#btn-add-task`, `#task-error`, `#task-list`, `#link-label-input`, `#link-url-input`, `#btn-add-link`, `#link-error`, `#links-container`)
  _Requirements: 6.1, 6.2_

- [x] 2. Implement CSS foundation
  - [ ] 2.1. Define CSS custom properties in `:root` (`--bg`, `--surface`, `--accent`, `--accent-hover`, `--text`, `--text-muted`, `--danger`, `--done-text`, `--radius`) matching the design palette
  - [ ] 2.2. Write global reset (`box-sizing: border-box`, `margin: 0`, `padding: 0`) and `body` styles (background color, font family, text color)
  - [ ] 2.3. Implement `.dashboard-grid` as a two-column CSS Grid; set `.widget-greeting` and `.widget-todo` to `grid-column: 1 / -1`
  - [ ] 2.4. Add `@media (max-width: 700px)` rule that collapses `.dashboard-grid` to a single column
  - [ ] 2.5. Style widget cards (`.widget-*`): `background: var(--surface)`, `border-radius: var(--radius)`, `padding`, `box-shadow`
  - [ ] 2.6. Style the clock (`#clock-display`: `4rem`, `font-weight: 700`), greeting (`#greeting-text`: `1.5rem`, `font-weight: 600`), date (`#date-display`: muted color), and widget section headings (`text-transform: uppercase`, `letter-spacing: 0.1em`)
  - [ ] 2.7. Style all `<button>` elements: accent background, hover transition (150 ms), border-radius; style the disabled state (`opacity: 0.4; cursor: not-allowed`)
  - [ ] 2.8. Style the `.done` task class: `text-decoration: line-through`, `color: var(--done-text)`
  - [ ] 2.9. Add `@keyframes flash` animation for `#timer-display` and a `.timer-done` trigger class
  - [ ] 2.10. Style text inputs and the inline error messages (`.error-msg`): red color, small font, hidden by default (`display: none`), visible when `.visible` class is present
  _Requirements: 6.3, 6.4, 6.5, 6.6_

- [x] 3. Implement Greeting Widget
  - [ ] 3.1. Write `getGreeting(hour)` returning the correct string for each of the four time bands (5–11 → "Good Morning", 12–17 → "Good Afternoon", 18–20 → "Good Evening", 21–4 → "Good Night")
  - [ ] 3.2. Write `updateClock()`: read `new Date()`, format time as `HH:MM:SS` with zero-padding, format date using `toLocaleDateString` with `{ weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }`, call `getGreeting`, and write all three values to `#clock-display`, `#date-display`, `#greeting-text`
  - [ ] 3.3. In the `DOMContentLoaded` handler, call `updateClock()` once and schedule `setInterval(updateClock, 1000)`
  _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

- [x] 4. Implement Focus Timer
  - [ ] 4.1. Declare module-level `let timerSeconds = 1500` and `let timerIntervalId = null`
  - [ ] 4.2. Write `renderTimer()`: zero-pad minutes and seconds from `timerSeconds`, write `MM:SS` to `#timer-display`
  - [ ] 4.3. Write `notifyTimerDone()`: add `.timer-done` class to `#timer-display`, call `alert('Focus session complete!')`
  - [ ] 4.4. Write `tickTimer()`: decrement `timerSeconds`; if `0` call `stopTimer()` then `notifyTimerDone()`; otherwise call `renderTimer()`
  - [ ] 4.5. Write `startTimer()`: guard-return if `timerIntervalId !== null`; set interval calling `tickTimer` every 1000 ms; disable `#btn-start`; enable `#btn-stop`
  - [ ] 4.6. Write `stopTimer()`: clear the interval; set `timerIntervalId = null`; enable `#btn-start`; disable `#btn-stop`
  - [ ] 4.7. Write `resetTimer()`: call `stopTimer()`; set `timerSeconds = 1500`; remove `.timer-done` from `#timer-display`; call `renderTimer()`
  - [ ] 4.8. In `bindEventListeners`, attach `click` handlers: `#btn-start` → `startTimer`, `#btn-stop` → `stopTimer`, `#btn-reset` → `resetTimer`
  - [ ] 4.9. In the `DOMContentLoaded` handler, call `renderTimer()` to show the initial `25:00`
  _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7_

- [x] 5. Implement To-Do List
  - [ ] 5.1. Declare module-level `let tasks = []`
  - [ ] 5.2. Write `loadTasks()`: wrap `JSON.parse(localStorage.getItem('dashboard_tasks'))` in a `try/catch`; assign result to `tasks` or fall back to `[]`
  - [ ] 5.3. Write `saveTasks()`: call `localStorage.setItem('dashboard_tasks', JSON.stringify(tasks))`
  - [ ] 5.4. Write `renderTasks()`: clear `#task-list` innerHTML; for each task build a `<li>` containing a checkbox (`checked` if done), a `<span>` with the task title (add class `done` if completed), an Edit button, and a Delete button; attach `data-id` and `data-action` attributes on action buttons
  - [ ] 5.5. Write `addTask(title)`: trim title; if blank show `#task-error`; otherwise generate id, push `{ id, title, done: false }` to `tasks`, hide `#task-error`, clear input, call `saveTasks()` + `renderTasks()`
  - [ ] 5.6. Write `toggleTask(id)`: find task by id, flip `done`, call `saveTasks()` + `renderTasks()`
  - [ ] 5.7. Write `deleteTask(id)`: filter out the task, call `saveTasks()` + `renderTasks()`
  - [ ] 5.8. Write `beginEditTask(id)`: replace the title `<span>` with a pre-filled `<input>`; swap the Edit button for a Save button with the same `data-id`
  - [ ] 5.9. Write `saveEditTask(id, newTitle)`: trim newTitle; if blank call `renderTasks()` to restore; otherwise update `tasks[i].title`, call `saveTasks()` + `renderTasks()`
  - [ ] 5.10. In `bindEventListeners`, attach: `#btn-add-task` click and Enter keypress on `#task-input` → `addTask`; delegated click on `#task-list` to dispatch to `toggleTask`, `beginEditTask`, `saveEditTask`, or `deleteTask` based on `data-action`
  - [ ] 5.11. In the `DOMContentLoaded` handler, call `loadTasks()` then `renderTasks()`
  _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 5.1, 5.3_

- [x] 6. Implement Quick Links
  - [ ] 6.1. Declare module-level `let links = []`
  - [ ] 6.2. Write `loadLinks()`: wrap `JSON.parse(localStorage.getItem('dashboard_links'))` in a `try/catch`; assign result to `links` or fall back to `[]`
  - [ ] 6.3. Write `saveLinks()`: call `localStorage.setItem('dashboard_links', JSON.stringify(links))`
  - [ ] 6.4. Write `renderLinks()`: clear `#links-container` innerHTML; for each link build a wrapper `<div>` containing an `<a>` (styled as a button, `target="_blank"`, `rel="noopener noreferrer"`) and a Delete button with `data-id`
  - [ ] 6.5. Write `addLink(label, url)`: trim both; if either is blank show `#link-error`; otherwise generate id, push `{ id, label, url }` to `links`, hide `#link-error`, clear inputs, call `saveLinks()` + `renderLinks()`
  - [ ] 6.6. Write `deleteLink(id)`: filter out the link, call `saveLinks()` + `renderLinks()`
  - [ ] 6.7. In `bindEventListeners`, attach: `#btn-add-link` click → `addLink`; delegated click on `#links-container` → `deleteLink` for Delete buttons
  - [ ] 6.8. In the `DOMContentLoaded` handler, call `loadLinks()` then `renderLinks()`
  _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 5.2, 5.4_

- [x] 7. Wire initialization and event binding
  - [ ] 7.1. Write `bindEventListeners()` as a single function that consolidates all handlers from tasks 4.8, 5.10, and 6.7
  - [ ] 7.2. Write the `DOMContentLoaded` handler that calls `loadTasks()`, `loadLinks()`, `renderTasks()`, `renderLinks()`, `updateClock()`, `renderTimer()`, `setInterval(updateClock, 1000)`, and `bindEventListeners()` in that order
  _Requirements: 1.1, 2.1, 3.1, 4.1, 5.3, 5.4_

- [x] 8. MVP acceptance and cross-browser verification
  - [ ] 8.1. MVP-1 (Greeting): open `index.html`, confirm the clock ticks every second, the date is human-readable, and the greeting matches the current time band; set system clock to representative hours for all four bands and verify "Good Morning", "Good Afternoon", "Good Evening", "Good Night" each appear correctly
  - [ ] 8.2. MVP-2 (Focus Timer): click Start, verify countdown begins from 25:00 and Start becomes disabled; click Stop, verify countdown pauses; click Reset, verify display returns to 25:00; allow timer to reach 00:00 and confirm the notification fires and the timer stops
  - [ ] 8.3. MVP-3 (To-Do List): add a task, verify it appears; edit it, verify the title updates; check the checkbox, verify the task is visually marked done; delete it, verify it is removed; refresh the page and confirm the task list is restored from Local Storage; attempt to add a blank task and confirm the error message appears without adding an item
  - [ ] 8.4. MVP-4 (Quick Links): add a link with label and URL, verify a button appears; click the button, verify the URL opens in a new tab; delete the link, verify it is removed; refresh the page and confirm the link list is restored from Local Storage; attempt to add a link with a blank label or URL and confirm the error message appears without adding an item
  - [ ] 8.5. Cross-browser: repeat tasks 8.1–8.4 in Chrome, Firefox, Edge, and Safari; note any rendering or behavior differences
  - [ ] 8.6. Responsive layout: resize the viewport below 700 px and confirm the grid collapses to a single column with no overflow or broken layout
  - [ ] 8.7. Local Storage integrity: open DevTools Application → Local Storage after adding tasks and links; verify `dashboard_tasks` and `dashboard_links` contain valid JSON matching the in-memory state
  _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 2.1, 2.2, 2.4, 2.5, 2.6, 2.7, 3.1, 3.2, 3.3, 3.7, 3.8, 4.1, 4.2, 4.3, 4.4, 4.5, 5.1, 5.2, 6.5, 6.6_

- [x] 9. Implement Custom Name in Greeting (FR-5)
  - [ ] 9.1. Add a `<div class="name-form">` with `#name-input` (type text) and `#btn-save-name` button inside `.widget-greeting` in `index.html`, below `#date-display`
  - [ ] 9.2. Declare module-level `let userName = ''` in `script.js`
  - [ ] 9.3. Write `loadName()`: read `localStorage.getItem('dashboard_name')`, trim the result; set `userName` to the value if non-empty, otherwise `''`
  - [ ] 9.4. Write `saveName(name)`: trim name; if non-empty set `userName = name` and call `localStorage.setItem('dashboard_name', name)`; if empty set `userName = ''` and call `localStorage.removeItem('dashboard_name')`; then call `updateClock()` to refresh the greeting immediately
  - [ ] 9.5. Modify `updateClock()`: build the greeting string as `getGreeting(hour) + (userName ? ', ' + userName : '')` and write it to `#greeting-text`
  - [ ] 9.6. In `bindEventListeners`, attach `#btn-save-name` click → `saveName(document.getElementById('name-input').value)`; also fire on Enter keydown on `#name-input`
  - [ ] 9.7. In the `DOMContentLoaded` handler, call `loadName()` before `updateClock()`; populate `#name-input` with the loaded `userName` so the user can see and edit their current name
  - [ ] 9.8. Add `.name-form` CSS rule to `style.css`: flex layout with `flex-wrap: wrap`, `gap: 0.5rem`, `margin-top: 0.75rem`, matching the visual style of `.task-form`
  _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7_

- [x] 10. Implement Prevent Duplicate Tasks (FR-6)
  - [ ] 10.1. Write `isDuplicateTask(title, excludeId)` in `script.js`: return `true` if any task in `tasks[]` has `task.title.trim().toLowerCase() === title.trim().toLowerCase()` AND `task.id !== excludeId`; `excludeId` is `null` for new-task checks
  - [ ] 10.2. Modify `addTask(title)`: after the blank-title guard, call `isDuplicateTask(trimmed, null)`; if `true`, set `#task-error` text to "A task with this name already exists." and return without adding
  - [ ] 10.3. Modify `saveEditTask(id, newTitle)`: after the blank-title guard, call `isDuplicateTask(trimmed, id)`; if `true`, call `renderTasks()` to discard the edit and return without saving
  - [ ] 10.4. Verify that `isDuplicateTask` is NOT called during `toggleTask`, `deleteTask`, or `loadTasks` — no changes needed to those functions
  - [ ] 10.5. No HTML or CSS changes required for this enhancement
  _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6_

- [x] 11. Implement Sort Tasks (FR-7)
  - [ ] 11.1. Add a `<div class="sort-controls">` with a `<label for="sort-select">Sort:</label>` and `<select id="sort-select">` with three `<option>` values (`newest`, `oldest`, `alpha`) inside `.widget-todo` in `index.html`, above `<ul id="task-list">`
  - [ ] 11.2. Declare module-level `let currentSort = 'newest'` in `script.js`
  - [ ] 11.3. Write `getSortedTasks()`: return a shallow copy of `tasks[]` sorted per `currentSort` — newest: descending by `parseInt(task.id)`, oldest: ascending by `parseInt(task.id)`, alpha: ascending by `task.title.toLowerCase()`; never mutate `tasks[]`
  - [ ] 11.4. Modify `renderTasks()`: replace `tasks.forEach(…)` with `const displayTasks = getSortedTasks(); displayTasks.forEach(…)`
  - [ ] 11.5. In `bindEventListeners`, attach `#sort-select` `change` event: set `currentSort = e.target.value`, call `renderTasks()`
  - [ ] 11.6. In the `DOMContentLoaded` handler, set `document.getElementById('sort-select').value = currentSort` after `renderTasks()` to sync the control with the default sort
  - [ ] 11.7. Add `.sort-controls` CSS rule to `style.css`: flex row, `align-items: center`, `gap: 0.5rem`, `margin-bottom: 0.75rem`; style `#sort-select` to match the dark theme (`background: var(--surface)`, `color: var(--text)`, `border: 1px solid #334155`, `border-radius: var(--radius)`, `padding: 0.4rem 0.5rem`)
  _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_

- [x] 12. Phase 2 acceptance verification
  - [ ] 12.1. FR-5 (Custom Name): enter a name and save; verify greeting shows "Good [Time], [Name]"; refresh and verify greeting persists; clear the name field and save; verify greeting reverts to plain form; verify clock and date still update normally
  - [ ] 12.2. FR-6 (Duplicate add): add a task "Buy Milk"; attempt to add "buy milk" and "BUY MILK"; verify both are rejected with the duplicate error message and the task list is unchanged
  - [ ] 12.3. FR-6 (Duplicate edit): edit "Buy Milk" and try to save as "buy milk" (duplicate of itself — must be accepted); add a second task "Read Book"; edit "Buy Milk" and try to save as "read book"; verify it is rejected
  - [ ] 12.4. FR-7 (Sort display): add tasks A, B, C in order; select Oldest First and verify order A→B→C; select A–Z and verify alphabetical order; select Newest First and verify reverse insertion order; verify task content and done state are unchanged across all sorts
  - [ ] 12.5. FR-7 (Sort does not affect storage): after sorting, open DevTools Local Storage; verify `dashboard_tasks` reflects insertion order, not the display sort order
  - [ ] 12.6. Regression: confirm existing add/edit/complete/delete/persist behaviour for tasks is unaffected by the three enhancements; confirm timer, greeting time/date, and quick links are unaffected
  _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_

## Notes

- Tasks 3, 4, 5, 6, and 7 all write into `js/script.js`. They can be implemented in any order within wave 1, but task 7 must follow all of them (wave 2).
- Task 2 (CSS) can be developed in parallel with the JavaScript tasks since it only touches `css/style.css`.
- The Local Storage keys `dashboard_tasks` and `dashboard_links` are fixed identifiers; do not change them without updating both `saveTasks`/`loadTasks` and `saveLinks`/`loadLinks`.
- No build tools or test runner are needed; open `index.html` directly in the browser during development.
- Phase 2 tasks (9, 10, 11, 12) are additive. They extend existing functions and add small HTML/CSS blocks without touching unrelated MVP logic.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2"] },
    { "id": 1, "tasks": ["1.3"] },
    { "id": 2, "tasks": ["1.4"] },
    { "id": 3, "tasks": ["2.1", "2.2", "3.1", "4.1", "5.1", "6.1"] },
    { "id": 4, "tasks": ["2.3", "2.5", "3.2", "4.2", "5.2", "5.3", "6.2", "6.3"] },
    { "id": 5, "tasks": ["2.4", "2.6", "2.7", "2.8", "2.9", "2.10", "3.3", "4.3", "4.4", "4.5", "4.6", "4.7", "5.4", "5.5", "5.6", "5.7", "5.8", "5.9", "6.4", "6.5", "6.6"] },
    { "id": 6, "tasks": ["4.8", "4.9", "5.10", "5.11", "6.7", "6.8"] },
    { "id": 7, "tasks": ["7.1"] },
    { "id": 8, "tasks": ["7.2"] },
    { "id": 9, "tasks": ["8.1", "8.2", "8.3", "8.4", "8.5", "8.6", "8.7"] },
    { "id": 10, "tasks": ["9.1", "9.2", "9.3", "10.1", "10.2", "11.1", "11.2"] },
    { "id": 11, "tasks": ["9.4", "9.5", "9.8", "10.3", "10.4", "11.3", "11.4", "11.5", "11.7"] },
    { "id": 12, "tasks": ["9.6", "9.7", "10.5", "11.6"] },
    { "id": 13, "tasks": ["12.1", "12.2", "12.3", "12.4", "12.5", "12.6"] }
  ]
}
```
