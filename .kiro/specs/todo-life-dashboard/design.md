# Design Document

## Overview

The Todo List Life Dashboard is a single-page, client-side web application. All logic lives in one HTML file, one CSS file, and one JavaScript file. No build tools, no frameworks, no server. The app opens directly from the filesystem or any static host.

### Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| State model | In-memory arrays synced to Local Storage | Simple, no reactivity library needed |
| Timer implementation | `setInterval` with a seconds counter | Straightforward; avoids drift for a 25-min session |
| DOM updates | Direct DOM manipulation (no virtual DOM) | Fits vanilla JS constraint; dataset is small |
| ID generation | `Date.now()` + `Math.random()` string | Collision-free for a single-user app |
| Styling | CSS custom properties + Flexbox/Grid | Responsive without a framework |
| Persistence keys | `dashboard_tasks` and `dashboard_links` | Namespaced to avoid collisions with other apps |

---

## Architecture

The app uses a simple **State → Render** loop:

1. User action triggers an event handler in `script.js`.
2. Handler mutates the in-memory state array.
3. Handler calls `save()` to write the new state to Local Storage.
4. Handler calls `render()` to rebuild the relevant DOM section from state.

```mermaid
flowchart TD
    A[Page Load] --> B[loadState from LocalStorage]
    B --> C[renderAll]
    C --> D[startClockTick]

    U[User Interaction] --> E[Event Handler]
    E --> F[Mutate State]
    F --> G[save to LocalStorage]
    G --> H[render affected widget]

    T[setInterval 1 s] --> I{Which tick?}
    I -->|Clock tick| J[updateClock]
    I -->|Timer tick| K[decrementTimer]
    K --> L{reached 00:00?}
    L -->|Yes| M[stopTimer + notify]
    L -->|No| N[updateTimerDisplay]
```

---

## File Structure

```
index.html          ← markup and widget scaffolding
css/
  style.css         ← all styling, custom properties, responsive rules
js/
  script.js         ← all application logic
```

**Validates: Requirements 6.1**

---

## Components and Interfaces

### 1. Greeting Widget

**HTML hooks:** `#greeting-text`, `#clock-display`, `#date-display`

**JavaScript:**

```js
function getGreeting(hour) → string
// hour 5–11  → "Good Morning"
// hour 12–17 → "Good Afternoon"
// hour 18–20 → "Good Evening"
// hour 21–23 or 0–4 → "Good Night"

function updateClock() → void
// Reads new Date(), formats time as HH:MM:SS, formats date as
// "Weekday, Month DD, YYYY", selects greeting, writes to DOM.
// Called once on load, then by the 1-second clock interval.
```

**Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5, 1.6**

---

### 2. Focus Timer

**HTML hooks:** `#timer-display`, `#btn-start`, `#btn-stop`, `#btn-reset`

**State (module-level variables):**

```js
let timerSeconds = 25 * 60;   // remaining seconds
let timerIntervalId = null;    // null when stopped
```

**JavaScript:**

```js
function startTimer() → void
// Guard: return early if timerIntervalId !== null.
// Sets interval that calls tickTimer() every 1000 ms.
// Disables #btn-start, enables #btn-stop.

function stopTimer() → void
// Clears timerIntervalId, sets it to null.
// Enables #btn-start, disables #btn-stop.

function resetTimer() → void
// Calls stopTimer(), sets timerSeconds = 1500, calls renderTimer().

function tickTimer() → void
// Decrements timerSeconds. If 0, calls stopTimer() + notifyTimerDone().
// Otherwise calls renderTimer().

function renderTimer() → void
// Formats timerSeconds as MM:SS, writes to #timer-display.

function notifyTimerDone() → void
// Flashes #timer-display with a CSS class and shows a browser alert.
```

**Validates: Requirements 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7**

---

### 3. To-Do List

**HTML hooks:** `#task-input`, `#btn-add-task`, `#task-error`, `#task-list`

**Data model — Task object:**

```js
{
  id: string,        // unique identifier
  title: string,     // task text
  done: boolean      // completion state
}
```

**State:** `let tasks = []`

**JavaScript:**

```js
function loadTasks() → void
// Reads dashboard_tasks from localStorage, parses JSON → tasks[].
// Falls back to [] on missing or corrupt data.

function saveTasks() → void
// JSON.stringify(tasks) → localStorage.setItem('dashboard_tasks', …)

function addTask(title) → void
// Validates trimmed title is non-empty; sets #task-error if blank.
// Creates Task object, pushes to tasks[], calls saveTasks() + renderTasks().

function toggleTask(id) → void
// Finds task by id, flips done boolean, calls saveTasks() + renderTasks().

function deleteTask(id) → void
// Filters tasks[] removing the matching id, calls saveTasks() + renderTasks().

function beginEditTask(id) → void
// Replaces task's title <span> with an <input> pre-filled with current title.
// Shows a Save button in place of the Edit button.

function saveEditTask(id, newTitle) → void
// Validates newTitle; if blank, restores original text without saving.
// Otherwise updates tasks[id].title, calls saveTasks() + renderTasks().

function renderTasks() → void
// Clears #task-list innerHTML.
// For each task, creates a <li> with checkbox, title span, edit button,
// delete button. Adds CSS class 'done' to completed tasks.
```

**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 5.1, 5.3**

---

### 4. Quick Links

**HTML hooks:** `#link-label-input`, `#link-url-input`, `#btn-add-link`, `#link-error`, `#links-container`

**Data model — QuickLink object:**

```js
{
  id: string,     // unique identifier
  label: string,  // display text on button
  url: string     // destination URL
}
```

**State:** `let links = []`

**JavaScript:**

```js
function loadLinks() → void
// Reads dashboard_links from localStorage, parses JSON → links[].
// Falls back to [] on missing or corrupt data.

function saveLinks() → void
// JSON.stringify(links) → localStorage.setItem('dashboard_links', …)

function addLink(label, url) → void
// Validates label and url are non-empty; sets #link-error if blank.
// Creates QuickLink object, pushes to links[], calls saveLinks() + renderLinks().

function deleteLink(id) → void
// Filters links[] removing the matching id, calls saveLinks() + renderLinks().

function renderLinks() → void
// Clears #links-container innerHTML.
// For each link, creates a wrapper div containing:
//   - <a> styled as a button (target="_blank", rel="noopener noreferrer")
//   - a delete button
```

**Validates: Requirements 4.1, 4.2, 4.3, 4.4, 4.5, 5.2, 5.4**

---

## Data Models

### Local Storage Schema

| Key | Type | Shape |
|-----|------|-------|
| `dashboard_tasks` | JSON string | `Task[]` |
| `dashboard_links` | JSON string | `QuickLink[]` |

```js
// Task
{ id: "1734432000123_0.47", title: "Buy groceries", done: false }

// QuickLink
{ id: "1734432000456_0.82", label: "GitHub", url: "https://github.com" }
```

Both keys are absent on first load; `loadTasks()` and `loadLinks()` treat absence as `[]`.

**Validates: Requirements 5.1, 5.2, 5.3, 5.4**

---

## Page Layout

The page uses a **two-column CSS Grid** on desktop that collapses to a single column on viewports below 700 px.

```
┌───────────────────────────────────────────────┐
│               GREETING WIDGET                 │  ← full width, top
│         Good Morning · 09:14:32               │
│         Thursday, December 17, 2026           │
├───────────────────────┬───────────────────────┤
│    FOCUS TIMER        │   QUICK LINKS         │
│       25:00           │  [GitHub] [YouTube]   │
│  [Start][Stop][Reset] │  + Add link…          │
├───────────────────────┴───────────────────────┤
│                   TO-DO LIST                  │  ← full width, bottom
│  [ ] Buy groceries  [Edit][Delete]            │
│  [✓] Read docs      [Edit][Delete]            │
│  + Add task…                                  │
└───────────────────────────────────────────────┘
```

**CSS Grid layout (desktop):**

```css
.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.widget-greeting,
.widget-todo { grid-column: 1 / -1; }   /* full width */
```

**Responsive breakpoint (≤ 700 px):**

```css
@media (max-width: 700px) {
  .dashboard-grid { grid-template-columns: 1fr; }
}
```

**Validates: Requirements 6.2, 6.3, 6.6**

---

## Visual Design

### Color Palette (CSS Custom Properties)

```css
:root {
  --bg:          #0f172a;   /* dark navy background */
  --surface:     #1e293b;   /* widget card background */
  --accent:      #6366f1;   /* indigo — primary actions */
  --accent-hover:#818cf8;
  --text:        #f1f5f9;   /* primary text */
  --text-muted:  #94a3b8;   /* secondary / labels */
  --danger:      #ef4444;   /* delete / error */
  --done-text:   #64748b;   /* strikethrough completed tasks */
  --radius:      0.75rem;
}
```

### Typography

- Font stack: `'Inter', system-ui, sans-serif` (system font stack; Inter loads from the OS if installed, otherwise falls back to system-ui — no external font request needed).
- Clock display: `4rem`, `font-weight: 700`.
- Greeting text: `1.5rem`, `font-weight: 600`.
- Widget headings: `1rem`, `text-transform: uppercase`, `letter-spacing: 0.1em`.
- Body / task text: `1rem`, `line-height: 1.6`.

### Interaction States

- Buttons use `:hover` background shift and a 150 ms `transition`.
- Completed tasks get `text-decoration: line-through` and `color: var(--done-text)`.
- Disabled Start button uses `opacity: 0.4; cursor: not-allowed`.
- Timer display flashes with a CSS `@keyframes` animation on completion.

**Validates: Requirements 6.3, 6.4**

---

## Error Handling

| Situation | Handling |
|-----------|----------|
| Empty task title on add | Show inline `#task-error` message; do not add task |
| Blank title on edit save | Restore original title; dismiss edit mode silently |
| Empty label or URL on link add | Show inline `#link-error` message; do not add link |
| Corrupt JSON in Local Storage | `try/catch` in `loadTasks` / `loadLinks`; fall back to `[]` |
| Start clicked while timer running | `startTimer` early-returns if `timerIntervalId !== null` |

---

## Initialization Sequence

```js
document.addEventListener('DOMContentLoaded', () => {
  loadTasks();
  loadLinks();
  renderTasks();
  renderLinks();
  updateClock();
  renderTimer();
  setInterval(updateClock, 1000);   // clock tick
  bindEventListeners();
});
```

All event listeners (button clicks, form submits, Enter-key on inputs) are attached in `bindEventListeners()` to keep initialization clean.

---

## Testing Strategy

This project has no test framework (NFR-1 explicitly excludes test setup). Correctness is verified through:

- **Manual smoke testing** — open `index.html` in each target browser and exercise every acceptance criterion.
- **Console assertions** — key functions log errors to `console.error` for unexpected states during development.
- **Local Storage inspection** — Chrome DevTools Application tab confirms correct serialization after each mutation.

Property-based testing does not apply here: the behavior is UI-driven CRUD with no non-trivial algebraic invariants that require generative testing. All correctness verification is example-based and manual.

---

## Correctness Properties

### Property 1: Greeting reflects time of day

For any hour value `h` in `[0, 23]`, `getGreeting(h)` returns exactly one of the four defined greeting strings, with no hour mapping to two greetings and no hour left without a greeting.

Verification strategy: manual smoke test across four time bands (morning, afternoon, evening, night). Set system clock to a representative hour in each band and confirm the displayed greeting.

**Validates: Requirements 1.3, 1.4, 1.5, 1.6**

### Property 2: Task list round-trips through Local Storage without data loss

After any sequence of add, toggle, edit, or delete operations, serializing `tasks[]` to Local Storage and immediately deserializing it produces an array equal to `tasks[]` (same length, same ids, same titles, same done values).

Verification strategy: DevTools Local Storage inspection after each mutation; compare the parsed JSON object to the in-memory array.

**Validates: Requirements 3.1, 3.2, 3.5, 3.7, 3.8, 5.1, 5.3**

### Property 3: Quick Links round-trip through Local Storage without data loss

After any sequence of add or delete operations, serializing `links[]` to Local Storage and immediately deserializing it produces an array equal to `links[]` (same length, same ids, same labels, same urls).

Verification strategy: DevTools Local Storage inspection after each mutation; compare the parsed JSON object to the in-memory array.

**Validates: Requirements 4.1, 4.2, 4.5, 5.2, 5.4**

### Property 4: Focus Timer countdown is monotonically decreasing

While the timer is running, each successive value of `timerSeconds` is exactly one less than the previous value until it reaches zero. The timer never increments and never skips more than one second per tick.

Verification strategy: manual smoke test — start timer, observe display ticking 25:00 → 24:59 → …; verify no jump or upward movement.

**Validates: Requirements 2.2, 2.3, 2.6**

### Property 5: Blank input is always rejected without side effects

Submitting an empty or whitespace-only task title never modifies `tasks[]` or Local Storage. Submitting a Quick Link with an empty label or URL never modifies `links[]` or Local Storage.

Verification strategy: attempt blank submissions for both widgets; confirm Local Storage is unchanged via DevTools; confirm the error message is visible.

**Validates: Requirements 3.3, 3.6, 4.3**

---

## Phase 2 Enhancements

The three enhancements below are additive. They do not restructure the existing State → Render loop; they extend it with new state variables, new helper functions, and minimal HTML additions. No new files are introduced.

---

### Enhancement 1: Custom Name in Greeting (FR-5)

**HTML change — `index.html`:** Add a name-entry form inside `.widget-greeting` below `#date-display`:

```html
<div class="name-form">
  <input id="name-input" type="text" placeholder="Enter your name…" aria-label="Your name" />
  <button id="btn-save-name" type="button">Save Name</button>
</div>
```

**Local Storage key:** `dashboard_name` (plain string, not JSON).

**New state variable in `script.js`:**

```js
let userName = '';   // empty string when no name is saved
```

**New functions:**

```js
function loadName() → void
// Reads localStorage.getItem('dashboard_name'); trims the result.
// Sets userName to the value if non-empty, otherwise ''.

function saveName(name) → void
// Trims name. If non-empty, sets userName = name,
//   calls localStorage.setItem('dashboard_name', name).
// If empty, sets userName = '',
//   calls localStorage.removeItem('dashboard_name').
// Calls updateClock() to refresh the greeting immediately.
```

**Modified function — `updateClock()`:**

```js
// Change the greeting line from:
document.getElementById('greeting-text').textContent = getGreeting(hour);
// To:
const greeting = userName
  ? getGreeting(hour) + ', ' + userName
  : getGreeting(hour);
document.getElementById('greeting-text').textContent = greeting;
```

**Initialisation:** call `loadName()` before `updateClock()` in the `DOMContentLoaded` handler.

**Event binding:** attach `#btn-save-name` click → `saveName(nameInput.value)`.

**CSS change — `style.css`:** add `.name-form` flex layout (gap, wrap) consistent with existing `.task-form` and `.link-form` patterns. No new custom properties needed.

**Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7**

---

### Enhancement 2: Prevent Duplicate Tasks (FR-6)

No HTML changes required. No new CSS needed.

**New helper function in `script.js`:**

```js
function isDuplicateTask(title, excludeId) → boolean
// Returns true if any task in tasks[] has a trimmed, lower-cased title
// equal to title.trim().toLowerCase(), AND whose id !== excludeId.
// excludeId is null when checking a new task (no exclusion).
```

**Modified function — `addTask(title)`:**

```js
// After the blank-title check, before pushing the new task:
if (isDuplicateTask(trimmed, null)) {
  errorEl.textContent = 'A task with this name already exists.';
  errorEl.classList.add('visible');
  return;
}
```

**Modified function — `saveEditTask(id, newTitle)`:**

```js
// After the blank-title check, before updating the task:
if (isDuplicateTask(trimmed, id)) {
  renderTasks();   // discard edit, restore original display
  // Optionally surface a brief error — reuse #task-error
  return;
}
```

**Validates: Requirements 8.1, 8.2, 8.3, 8.4, 8.5, 8.6**

---

### Enhancement 3: Sort Tasks (FR-7)

**HTML change — `index.html`:** Add a sort control inside `.widget-todo`, above `<ul id="task-list">`:

```html
<div class="sort-controls">
  <label for="sort-select">Sort:</label>
  <select id="sort-select">
    <option value="newest">Newest First</option>
    <option value="oldest">Oldest First</option>
    <option value="alpha">A–Z</option>
  </select>
</div>
```

**New state variable in `script.js`:**

```js
let currentSort = 'newest';   // default sort order
```

**Task data model update:** Tasks already have an `id` field formed from `Date.now() + '_' + Math.random()`. The numeric prefix is the creation timestamp and is sufficient for newest/oldest ordering without adding a separate `createdAt` field.

```js
// Extract timestamp from id for sorting:
function getTaskTimestamp(task) {
  return parseInt(task.id.split('_')[0], 10);
}
```

**New function:**

```js
function getSortedTasks() → Task[]
// Returns a shallow copy of tasks[] sorted according to currentSort:
//   'newest' → descending by timestamp (highest id prefix first)
//   'oldest' → ascending by timestamp (lowest id prefix first)
//   'alpha'  → ascending by title.toLowerCase()
// Never mutates the tasks[] array.
```

**Modified function — `renderTasks()`:**

```js
// Replace direct iteration over tasks[] with:
const displayTasks = getSortedTasks();
displayTasks.forEach(function(task) { … });
```

**Modified function — `addTask(title)`:** No change to push logic. Tasks always push to the end of `tasks[]`; `getSortedTasks()` handles display order.

**Event binding:** attach `#sort-select` `change` event → set `currentSort = e.target.value`, call `renderTasks()`.

**Initialisation:** set `#sort-select` value to `currentSort` in the `DOMContentLoaded` handler after `renderTasks()`.

**CSS change — `style.css`:** add `.sort-controls` flex row style (align-items center, gap, margin-bottom). Style the `<select>` to match the existing dark theme (background `var(--surface)`, color `var(--text)`, border `1px solid #334155`, border-radius `var(--radius)`).

**Validates: Requirements 9.1, 9.2, 9.3, 9.4, 9.5, 9.6**

---

### Phase 2 Correctness Properties

### Property 6: Custom Name greeting is consistent

For any saved non-empty name `n`, `updateClock()` produces a greeting string of the form `"[time-band greeting], [n]"`. For an empty or absent name, it produces the plain time-band greeting with no comma or suffix.

Verification strategy: save a name, observe the greeting; clear the name input and save empty, verify the greeting reverts to the plain form.

**Validates: Requirements 7.2, 7.5, 7.6**

### Property 7: Duplicate detection is symmetric and case-insensitive

`isDuplicateTask(title, null)` returns `true` for `"Buy milk"`, `"buy milk"`, `"BUY MILK"`, and `"  buy milk  "` when a task with title `"Buy Milk"` already exists. During editing, `isDuplicateTask(title, id)` returns `false` when the title matches only the task being edited.

Verification strategy: add a task "Buy Milk"; attempt to add "buy milk" and "BUY MILK" — both should be rejected; edit "Buy Milk" and save without changing the title — should be accepted.

**Validates: Requirements 8.1, 8.2, 8.3, 8.4, 8.5**

### Property 8: Sort does not mutate the stored task array

After calling `getSortedTasks()` with any sort order, the `tasks[]` array retains its original insertion order. Local Storage content is unchanged.

Verification strategy: add tasks A, B, C; switch sort to A–Z; verify DevTools Local Storage still shows insertion order; switch back to Newest First and verify the order matches original insertion.

**Validates: Requirements 9.3, 9.6**
