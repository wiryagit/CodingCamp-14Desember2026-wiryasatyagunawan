---
inclusion: always
---

# Project Constraints and Engineering Rules

## 1. Purpose

This document defines the mandatory technical constraints, non-functional requirements, folder structure rules, and minimum viable product (MVP) features for the Todo Life Dashboard project.

These constraints are established by the project instructor and must be followed throughout specification, design, implementation, and validation.

**All project decisions, requirements, designs, tasks, and code implementations must comply with this document.**

If any specification or implementation conflicts with these constraints, this document takes precedence.

---

## 2. Technical Constraints

### TC-1: Technology Stack

The project must use only the following technologies:

- HTML for document structure.
- CSS for styling.
- Vanilla JavaScript for application logic.

Restrictions:

- Do not use JavaScript frameworks or libraries such as React, Vue, Angular, or similar frameworks.
- Do not introduce frontend build tools or unnecessary dependencies.
- No backend server is required.
- The application must operate entirely on the client side.

### TC-2: Data Storage

- Use the browser Local Storage API for persistent data storage.
- All application data must be stored client-side.
- Do not introduce a backend database.
- Do not require external APIs or server-side data storage.
- Ensure application data remains available after the browser is refreshed or reopened, subject to browser storage availability.

### TC-3: Browser Compatibility

The application must work in modern versions of:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Apple Safari

The application should be usable as either:

- A standalone web application.
- A browser extension.

Do not introduce browser-specific dependencies that unnecessarily restrict compatibility.

---

## 3. Non-Functional Requirements

### NFR-1: Simplicity

The application must:

- Have a clean and minimal interface.
- Be easy to understand and use.
- Require no complex setup.
- Require no test framework or dedicated test environment setup.

Prefer straightforward implementations over unnecessary abstractions or architectural complexity.

### NFR-2: Performance

The application must:

- Load quickly.
- Provide responsive user interactions.
- Avoid noticeable lag when adding, editing, deleting, or updating data.
- Avoid unnecessary background processing and resource consumption.

### NFR-3: Visual Design

The application must:

- Have a user-friendly and aesthetically pleasing interface.
- Maintain a clear visual hierarchy.
- Use readable typography.
- Present information in an organized and understandable manner.
- Maintain consistent styling across application components.

---

## 4. Folder Structure Rules

The following folder restrictions are mandatory:

- Only ONE CSS file is allowed inside the `css/` directory.
- Only ONE JavaScript file is allowed inside the `js/` directory.
- Keep code clean, readable, and maintainable.

Do not create additional CSS or JavaScript files inside their respective directories.

Before introducing any new file, verify that it does not violate these restrictions.

A suggested structure is:

```text
todo-life-dashboard/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── assets/
│   └── ...
│
└── .kiro/
    ├── steering/
    │   └── project-constraints.md
    │
    └── specs/
        └── todo-life-dashboard/
            ├── requirements.md
            ├── design.md
            └── tasks.md
```

This structure is a recommendation, not an additional mandatory requirement, except for the CSS and JavaScript file-count restrictions.

---

## 5. Required Features (MVP)

The following features are mandatory for the initial release.

### MVP-1: Greeting

The application must:

- Display the current time.
- Display the current date.
- Display a greeting based on the time of day.

The displayed time and date should remain current without requiring a page refresh.

### MVP-2: Focus Timer

The application must provide a 25-minute focus timer with:

- Start button.
- Stop button.
- Reset button.

The timer must behave predictably and provide clear visual feedback about its current state.

Do not introduce additional timer modes or complex functionality unless they are justified and do not interfere with the mandatory MVP.

### MVP-3: To-Do List

The application must allow users to:

- Add tasks.
- Edit existing tasks.
- Mark tasks as done.
- Delete tasks.
- Save tasks using the browser Local Storage API.

Task data must persist after refreshing or reopening the application.

### MVP-4: Quick Links

The application must:

- Display buttons that open users' favorite websites.
- Allow website links to be saved using Local Storage.
- Retain saved links after refreshing or reopening the application.

Links should open their intended websites correctly.

---

## 6. Engineering Principles

The following principles should guide implementation:

1. Prefer vanilla JavaScript and native browser APIs.
2. Keep the application architecture simple and appropriate for its scope.
3. Avoid unnecessary dependencies, abstractions, and duplicated code.
4. Use semantic HTML where appropriate.
5. Maintain readable naming conventions and consistent formatting.
6. Keep CSS organized and avoid unnecessary style duplication.
7. Handle invalid or missing Local Storage data gracefully.
8. Validate user input where appropriate.
9. Ensure that user interactions provide clear feedback.
10. Avoid implementing features outside the MVP unless explicitly approved.

---

## 7. Specification Consistency Rules

These rules apply whenever requirements.md, design.md, or tasks.md are created or modified.

### 7.1 Requirements Consistency

- Every mandatory MVP feature must be represented in requirements.md.
- Requirements must not contradict the technical constraints or non-functional requirements.
- Acceptance criteria must be clear and verifiable.
- Do not introduce requirements that necessitate prohibited technologies.

### 7.2 Design Consistency

- Every technical decision must comply with the technology stack restrictions.
- The design must use Local Storage for persistent application data.
- The design must respect the folder structure restrictions.
- Components and interactions must remain feasible using HTML, CSS, and vanilla JavaScript.
- Do not introduce backend services or unnecessary external dependencies.

### 7.3 Task Consistency

- Every mandatory requirement must be covered by one or more implementation tasks.
- Tasks must follow the architecture and decisions documented in design.md.
- Task dependencies must be logically correct.
- Implementation steps must not violate the folder structure restrictions.
- Testing activities must not require a dedicated test framework or complex test setup.

### 7.4 Cross-Document Traceability

Maintain consistency across:

`requirements.md → design.md → tasks.md → implementation`

Every mandatory feature must be traceable from its requirement through its design and implementation tasks.

If a requirement is missing from the design or tasks, identify it before implementation.

If a design decision or task conflicts with a requirement or instructor constraint, report the conflict rather than silently changing the original specification.

---

## 8. Pre-Implementation Compliance Checklist

Before implementing any task, verify:

- [ ] Does the task comply with all relevant technical constraints?
- [ ] Does it use only HTML, CSS, and vanilla JavaScript?
- [ ] Does it respect client-side Local Storage requirements?
- [ ] Does it preserve modern browser compatibility?
- [ ] Does it comply with all folder structure restrictions?
- [ ] Does it align with requirements.md?
- [ ] Does it align with design.md?
- [ ] Are its dependencies and prerequisites satisfied?
- [ ] Does it support the required MVP?
- [ ] Does it avoid unnecessary complexity?

If a task violates a mandatory constraint, do not proceed with implementation until the conflict is resolved.

---

## 9. Conflict Resolution and Priority

When evaluating conflicting instructions or decisions, follow this priority:

1. Instructor-provided constraints and mandatory requirements in this document.
2. Approved project requirements in requirements.md.
3. Approved architectural and technical decisions in design.md.
4. Implementation tasks in tasks.md.
5. AI-generated suggestions and optional improvements.

Lower-priority decisions must never override higher-priority constraints.

If a conflict cannot be resolved without changing an instructor-provided requirement, explicitly identify it and request clarification rather than making assumptions.

---

## 10. Final Rule

**Simplicity, constraint compliance, and MVP completeness take priority over unnecessary technical sophistication.**

The goal is to build a functional, maintainable, user-friendly Todo Life Dashboard that satisfies the instructor's requirements without introducing technologies, dependencies, or complexity beyond the project's intended scope.