# Requirements Document

## Introduction

The **Todo List Life Dashboard** is a client-side web application that runs entirely in the browser with no backend. It gives users a single-page personal productivity hub combining a live greeting, a Pomodoro-style focus timer, a persistent to-do list, and a quick-access link bar. All data is stored in the browser's Local Storage so it survives page refreshes without any server.

The application is built with HTML, CSS, and vanilla JavaScript only, lives in a flat `css/` + `js/` folder structure (one file each), and must work in any modern browser (Chrome, Firefox, Edge, Safari).

## Glossary

| Term | Definition |
|------|------------|
| **Dashboard** | The single HTML page that hosts all four widgets. |
| **Greeting Widget** | The section showing the current time, date, and a time-of-day salutation. |
| **Focus Timer** | A countdown timer preset to 25 minutes (Pomodoro technique). |
| **Task** | A single to-do item with a title, a completion state, and a unique identifier. |
| **Task List** | The ordered collection of all Tasks shown to the user. |
| **Quick Link** | A user-defined label + URL pair rendered as a clickable button. |
| **Local Storage** | The browser's `window.localStorage` API used for client-side persistence. |
| **Modern Browser** | Chrome, Firefox, Edge, or Safari at a currently supported version. |
| **Custom Name** | A user-entered display name shown as part of the greeting (e.g., "Good Morning, Alex"). |
| **Duplicate Task** | A Task whose trimmed, case-insensitive title matches the trimmed, case-insensitive title of an already-existing Task in the list. |
| **Sort Order** | The user-selected ordering applied to the Task List display: Newest First, Oldest First, or Alphabetical (A–Z). |

---

## Requirements

### Requirement 1: Live Greeting

_Maps to: MVP-1_

**User Story:** As a user opening the dashboard, I want to see the current time, date, and a greeting that matches the time of day so that I feel oriented immediately.

#### Acceptance Criteria

- 1.1 THE Dashboard SHALL display the current time in HH:MM:SS format, updating every second.
- 1.2 THE Dashboard SHALL display the current date in a human-readable format (e.g., "Thursday, December 17, 2026").
- 1.3 WHEN the current hour is between 05:00 and 11:59, THE Dashboard SHALL display the greeting "Good Morning".
- 1.4 WHEN the current hour is between 12:00 and 17:59, THE Dashboard SHALL display the greeting "Good Afternoon".
- 1.5 WHEN the current hour is between 18:00 and 20:59, THE Dashboard SHALL display the greeting "Good Evening".
- 1.6 WHEN the current hour is between 21:00 and 04:59, THE Dashboard SHALL display the greeting "Good Night".

---

### Requirement 2: Focus Timer

_Maps to: MVP-2_

**User Story:** As a user who wants to work in focused sessions, I want a 25-minute countdown timer with start, stop, and reset controls so that I can manage my work intervals without leaving the page.

#### Acceptance Criteria

- 2.1 THE Focus Timer SHALL initialize at 25 minutes (25:00) on page load.
- 2.2 WHEN the user clicks Start, THE Focus Timer SHALL begin counting down in one-second intervals.
- 2.3 WHILE the Focus Timer is running, THE Dashboard SHALL update the displayed MM:SS value every second.
- 2.4 WHEN the user clicks Stop, THE Focus Timer SHALL pause at the current remaining time.
- 2.5 WHEN the user clicks Reset, THE Focus Timer SHALL return to 25:00 and stop counting.
- 2.6 WHEN the Focus Timer reaches 00:00, THE Focus Timer SHALL stop automatically and notify the user (e.g., an alert or an audible/visual signal).
- 2.7 WHILE the Focus Timer is running, THE Dashboard SHALL disable the Start button to prevent duplicate timers.

---

### Requirement 3: To-Do List

_Maps to: MVP-3_

**User Story:** As a user managing daily tasks, I want to add, edit, complete, and delete tasks that survive page refreshes so that my list is always up to date.

#### Acceptance Criteria

- 3.1 THE Task List SHALL load all previously saved Tasks from Local Storage on page load.
- 3.2 WHEN the user submits a non-empty task title, THE Task List SHALL add a new Task and save the updated list to Local Storage.
- 3.3 IF the user submits an empty or whitespace-only task title, THEN THE Task List SHALL reject the input and display an inline validation message.
- 3.4 WHEN the user clicks the Edit button on a Task, THE Task List SHALL present the task title in an editable field.
- 3.5 WHEN the user confirms an edit with a non-empty title, THE Task List SHALL update the Task title and save the updated list to Local Storage.
- 3.6 IF the user confirms an edit with an empty or whitespace-only title, THEN THE Task List SHALL reject the change and retain the original title.
- 3.7 WHEN the user clicks the complete/checkbox control on a Task, THE Task List SHALL toggle the Task's completion state and save the updated list to Local Storage.
- 3.8 WHEN the user clicks the Delete button on a Task, THE Task List SHALL remove that Task and save the updated list to Local Storage.
- 3.9 THE Task List SHALL visually distinguish completed Tasks from pending Tasks (e.g., strikethrough text or muted color).

---

### Requirement 4: Quick Links

_Maps to: MVP-4_

**User Story:** As a user who visits the same websites repeatedly, I want to save favorite URLs as labeled buttons so that I can open them in one click without typing.

#### Acceptance Criteria

- 4.1 THE Dashboard SHALL load all previously saved Quick Links from Local Storage on page load.
- 4.2 WHEN the user submits a Quick Link with a non-empty label and a valid URL, THE Dashboard SHALL add the Quick Link, render it as a button, and save the updated list to Local Storage.
- 4.3 IF the user submits a Quick Link with an empty label or empty URL, THEN THE Dashboard SHALL reject the input and display an inline validation message.
- 4.4 WHEN the user clicks a Quick Link button, THE Dashboard SHALL open the saved URL in a new browser tab.
- 4.5 WHEN the user clicks the Delete button on a Quick Link, THE Dashboard SHALL remove that Quick Link and save the updated list to Local Storage.

---

### Requirement 5: Data Persistence

**User Story:** As a user, I want all my tasks and quick links to persist between browser sessions so that I never lose my data by closing or refreshing the page.

#### Acceptance Criteria

- 5.1 THE Dashboard SHALL serialize the Task List to JSON and write it to Local Storage whenever the list changes.
- 5.2 THE Dashboard SHALL serialize the Quick Links list to JSON and write it to Local Storage whenever the list changes.
- 5.3 WHEN the Dashboard is loaded and Local Storage contains no task data, THE Dashboard SHALL initialize with an empty Task List.
- 5.4 WHEN the Dashboard is loaded and Local Storage contains no Quick Links data, THE Dashboard SHALL initialize with an empty Quick Links list.

---

### Requirement 6: Layout and Visual Design

**User Story:** As a user, I want a clean, readable, and responsive layout so that I can use the dashboard comfortably on any screen size.

#### Acceptance Criteria

- 6.1 THE Dashboard SHALL use a single HTML file (`index.html`), a single CSS file (`css/style.css`), and a single JavaScript file (`js/script.js`).
- 6.2 THE Dashboard SHALL present all four widgets (Greeting, Focus Timer, To-Do List, Quick Links) on one page without requiring navigation.
- 6.3 THE Dashboard SHALL apply clear visual hierarchy with distinct sections for each widget.
- 6.4 THE Dashboard SHALL use legible typography with sufficient contrast for readability.
- 6.5 THE Dashboard SHALL render correctly in Chrome, Firefox, Edge, and Safari at modern versions.
- 6.6 THE Dashboard SHALL have a responsive layout that adapts to both desktop and mobile viewport widths.

---

### Requirement 7: Custom Name in Greeting

_Maps to: FR-5_

**User Story:** As a user, I want to enter my name so that the greeting addresses me personally instead of showing a generic salutation.

#### Acceptance Criteria

- 7.1 THE Dashboard SHALL display a text input and a Save button in the Greeting Widget that allow the user to enter and save a Custom Name.
- 7.2 WHEN the user saves a non-empty Custom Name, THE Greeting Widget SHALL display the greeting as "Good [Time of Day], [Name]" (e.g., "Good Morning, Alex").
- 7.3 THE Dashboard SHALL persist the Custom Name to Local Storage under the key `dashboard_name` whenever it is saved.
- 7.4 WHEN the Dashboard is loaded and Local Storage contains a saved Custom Name, THE Greeting Widget SHALL display the personalised greeting immediately without requiring the user to re-enter the name.
- 7.5 WHEN the Dashboard is loaded and Local Storage contains no Custom Name, THE Greeting Widget SHALL display the standard greeting without a name (e.g., "Good Morning").
- 7.6 IF the user submits an empty or whitespace-only name, THEN THE Dashboard SHALL clear the Custom Name from Local Storage and revert the greeting to the standard (non-personalised) form.
- 7.7 THE Greeting Widget SHALL continue to display the correct time, date, and time-of-day greeting text after a Custom Name is saved or cleared.

---

### Requirement 8: Prevent Duplicate Tasks

_Maps to: FR-6_

**User Story:** As a user, I want the dashboard to stop me from accidentally adding the same task twice so that my list stays clean and unambiguous.

#### Acceptance Criteria

- 8.1 WHEN the user submits a new task title, THE Task List SHALL compare the trimmed, case-insensitive title against all existing Task titles (trimmed, case-insensitive).
- 8.2 IF a Duplicate Task is detected on add, THEN THE Task List SHALL reject the new task and display a clear inline message (e.g., "A task with this name already exists.").
- 8.3 WHEN the user saves an edited task title, THE Task List SHALL compare the trimmed, case-insensitive new title against all other Tasks (excluding the task being edited).
- 8.4 IF a Duplicate Task is detected on edit, THEN THE Task List SHALL reject the change, retain the original title, and display a clear inline message.
- 8.5 THE Task List SHALL NOT consider a task a Duplicate of itself during editing.
- 8.6 THE existing task completion, editing, deletion, and Local Storage persistence functionality SHALL remain intact.

---

### Requirement 9: Sort Tasks

_Maps to: FR-7_

**User Story:** As a user with many tasks, I want to choose how my task list is ordered so that I can focus on what matters most to me.

#### Acceptance Criteria

- 9.1 THE Task List SHALL provide a sort control offering at least three options: "Newest First" (default), "Oldest First", and "Alphabetical (A–Z)".
- 9.2 WHEN the user changes the sort control, THE Task List SHALL immediately re-render in the selected order.
- 9.3 THE Task List SHALL sort a copy of the task collection for display and SHALL NOT modify the stored order of Tasks in memory or in Local Storage.
- 9.4 THE sort control SHALL default to "Newest First" on page load.
- 9.5 WHILE any sort order is active, THE Task List SHALL correctly display both completed and incomplete Tasks.
- 9.6 THE existing Local Storage persistence for Tasks SHALL remain functional regardless of the active sort order.
