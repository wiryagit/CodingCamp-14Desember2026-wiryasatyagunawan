/* js/script.js — Todo Life Dashboard application logic */

// ---------------------------------------------------------------------------
// Greeting Widget
// ---------------------------------------------------------------------------

/**
 * Returns a time-of-day greeting string for the given hour (0–23).
 * @param {number} hour - The current hour in 24-hour format.
 * @returns {string}
 */
function getGreeting(hour) {
  if (hour >= 5 && hour <= 11) return 'Good Morning';
  if (hour >= 12 && hour <= 17) return 'Good Afternoon';
  if (hour >= 18 && hour <= 20) return 'Good Evening';
  return 'Good Night'; // 21–23 and 0–4
}

/**
 * Reads the current time, formats it, and writes the results to the DOM.
 */
function updateClock() {
  const now = new Date();
  const hour = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const timeString = `${String(hour).padStart(2, '0')}:${minutes}:${seconds}`;
  const dateString = now.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  document.getElementById('clock-display').textContent = timeString;
  document.getElementById('date-display').textContent = dateString;
  document.getElementById('greeting-text').textContent = getGreeting(hour) + (userName ? ', ' + userName : '');
}

// ---------------------------------------------------------------------------
// Focus Timer
// ---------------------------------------------------------------------------

let timerSeconds = 1500;      // 25 minutes in seconds
let timerIntervalId = null;   // null when timer is not running

/**
 * Formats timerSeconds as MM:SS and writes it to #timer-display.
 */
function renderTimer() {
  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  document.getElementById('timer-display').textContent = display;
}

/**
 * Adds the .timer-done class to #timer-display and alerts the user.
 */
function notifyTimerDone() {
  document.getElementById('timer-display').classList.add('timer-done');
  alert('Focus session complete!');
}

/**
 * Called every second while the timer is running.
 * Decrements timerSeconds; stops and notifies when it reaches 0.
 */
function tickTimer() {
  timerSeconds -= 1;
  if (timerSeconds <= 0) {
    timerSeconds = 0;
    stopTimer();
    notifyTimerDone();
  } else {
    renderTimer();
  }
}

/**
 * Starts the countdown. No-ops if the timer is already running.
 */
function startTimer() {
  if (timerIntervalId !== null) return;
  timerIntervalId = setInterval(tickTimer, 1000);
  document.getElementById('btn-start').disabled = true;
  document.getElementById('btn-stop').disabled = false;
}

/**
 * Stops the countdown without resetting the remaining time.
 */
function stopTimer() {
  clearInterval(timerIntervalId);
  timerIntervalId = null;
  document.getElementById('btn-start').disabled = false;
  document.getElementById('btn-stop').disabled = true;
}

/**
 * Stops the timer, resets to 25:00, and clears the done state.
 */
function resetTimer() {
  stopTimer();
  timerSeconds = 1500;
  document.getElementById('timer-display').classList.remove('timer-done');
  renderTimer();
}

// ---------------------------------------------------------------------------
// To-Do List
// ---------------------------------------------------------------------------

let tasks = [];
let currentSort = 'newest';

// ---------------------------------------------------------------------------
// Quick Links
// ---------------------------------------------------------------------------

let links = [];

// ---------------------------------------------------------------------------
// Custom Name
// ---------------------------------------------------------------------------

let userName = '';

/**
 * Loads tasks from Local Storage into the tasks array.
 * Falls back to [] if the key is absent or the JSON is corrupt.
 */
function loadTasks() {
  try {
    const stored = localStorage.getItem('dashboard_tasks');
    tasks = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(tasks)) tasks = [];
  } catch (e) {
    tasks = [];
  }
}

/**
 * Writes the current tasks array to Local Storage.
 */
function saveTasks() {
  localStorage.setItem('dashboard_tasks', JSON.stringify(tasks));
}

/**
 * Returns a shallow copy of tasks[] sorted according to currentSort.
 * 'newest' → descending by creation timestamp (highest id prefix first)
 * 'oldest' → ascending by creation timestamp (lowest id prefix first)
 * 'alpha'  → ascending by title.toLowerCase()
 * Never mutates tasks[].
 */
function getSortedTasks() {
  const copy = tasks.slice();
  if (currentSort === 'oldest') {
    copy.sort(function (a, b) {
      return parseInt(a.id, 10) - parseInt(b.id, 10);
    });
  } else if (currentSort === 'alpha') {
    copy.sort(function (a, b) {
      return a.title.toLowerCase().localeCompare(b.title.toLowerCase());
    });
  } else {
    // 'newest' — descending by timestamp
    copy.sort(function (a, b) {
      return parseInt(b.id, 10) - parseInt(a.id, 10);
    });
  }
  return copy;
}

/**
 * Rebuilds the #task-list DOM from the tasks array.
 */
function renderTasks() {
  const list = document.getElementById('task-list');
  list.innerHTML = '';

  const displayTasks = getSortedTasks();
  displayTasks.forEach(function (task) {
    const li = document.createElement('li');
    li.className = 'task-item';

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.setAttribute('data-id', task.id);
    checkbox.setAttribute('data-action', 'toggle');
    checkbox.setAttribute('aria-label', 'Mark task complete');

    // Title span
    const titleSpan = document.createElement('span');
    titleSpan.className = 'task-title' + (task.done ? ' done' : '');
    titleSpan.textContent = task.title;

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.textContent = 'Edit';
    editBtn.setAttribute('data-id', task.id);
    editBtn.setAttribute('data-action', 'edit');

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'btn-danger';
    deleteBtn.setAttribute('data-id', task.id);
    deleteBtn.setAttribute('data-action', 'delete');

    li.appendChild(checkbox);
    li.appendChild(titleSpan);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

/**
 * Returns true if any existing task has the same title (case-insensitive,
 * trim-aware) as the given title, excluding the task identified by excludeId.
 * Pass excludeId as null when checking for a new task.
 */
function isDuplicateTask(title, excludeId) {
  const normalised = title.trim().toLowerCase();
  return tasks.some(function (t) {
    return t.title.trim().toLowerCase() === normalised && t.id !== excludeId;
  });
}

/**
 * Adds a new task with the given title.
 * Shows #task-error and aborts if title is blank or already exists.
 */
function addTask(title) {
  const trimmed = title.trim();
  const errorEl = document.getElementById('task-error');

  if (!trimmed) {
    errorEl.textContent = 'Task title cannot be empty.';
    errorEl.classList.add('visible');
    return;
  }

  if (isDuplicateTask(trimmed, null)) {
    errorEl.textContent = 'A task with this name already exists.';
    errorEl.classList.add('visible');
    return;
  }

  errorEl.classList.remove('visible');

  const task = {
    id: Date.now() + '_' + Math.random(),
    title: trimmed,
    done: false,
  };

  tasks.push(task);
  saveTasks();
  renderTasks();

  document.getElementById('task-input').value = '';
}

/**
 * Toggles the done state of a task identified by id.
 */
function toggleTask(id) {
  const task = tasks.find(function (t) { return t.id === id; });
  if (task) {
    task.done = !task.done;
    saveTasks();
    renderTasks();
  }
}

/**
 * Removes the task with the given id.
 */
function deleteTask(id) {
  tasks = tasks.filter(function (t) { return t.id !== id; });
  saveTasks();
  renderTasks();
}

/**
 * Switches a task's title span into an inline edit input.
 */
function beginEditTask(id) {
  const list = document.getElementById('task-list');
  const editBtn = list.querySelector('[data-action="edit"][data-id="' + id + '"]');
  if (!editBtn) return;

  const li = editBtn.closest('li');
  const titleSpan = li.querySelector('.task-title');
  const currentTitle = titleSpan.textContent;

  // Replace span with input
  const input = document.createElement('input');
  input.type = 'text';
  input.value = currentTitle;
  input.className = 'task-edit-input';
  input.setAttribute('aria-label', 'Edit task title');
  li.replaceChild(input, titleSpan);

  // Swap Edit button for Save button
  editBtn.textContent = 'Save';
  editBtn.setAttribute('data-action', 'save-edit');

  input.focus();
  input.select();
}

/**
 * Commits an inline edit. Restores original text if newTitle is blank or duplicates another task.
 */
function saveEditTask(id, newTitle) {
  const trimmed = newTitle.trim();
  if (!trimmed) {
    // Discard edit — re-render restores original state
    renderTasks();
    return;
  }

  if (isDuplicateTask(trimmed, id)) {
    // Discard edit — another task already has this title
    renderTasks();
    return;
  }

  const task = tasks.find(function (t) { return t.id === id; });
  if (task) {
    task.title = trimmed;
    saveTasks();
  }
  renderTasks();
}

/**
 * Loads quick links from Local Storage into the links array.
 * Falls back to [] if the key is absent or the JSON is corrupt.
 */
function loadLinks() {
  try {
    const stored = localStorage.getItem('dashboard_links');
    links = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(links)) links = [];
  } catch (e) {
    links = [];
  }
}

/**
 * Writes the current links array to Local Storage.
 */
function saveLinks() {
  localStorage.setItem('dashboard_links', JSON.stringify(links));
}

/**
 * Rebuilds the #links-container DOM from the links array.
 */
function renderLinks() {
  const container = document.getElementById('links-container');
  container.innerHTML = '';

  links.forEach(function (link) {
    const wrapper = document.createElement('div');
    wrapper.className = 'link-item';

    // Anchor styled as a button
    const anchor = document.createElement('a');
    anchor.href = link.url;
    anchor.textContent = link.label;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.className = 'link-btn';

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'btn-danger';
    deleteBtn.setAttribute('data-id', link.id);
    deleteBtn.setAttribute('data-action', 'delete');

    wrapper.appendChild(anchor);
    wrapper.appendChild(deleteBtn);
    container.appendChild(wrapper);
  });
}

/**
 * Adds a new quick link with the given label and url.
 * Shows #link-error and aborts if either field is blank.
 */
function addLink(label, url) {
  const trimmedLabel = label.trim();
  const trimmedUrl = url.trim();
  const errorEl = document.getElementById('link-error');

  if (!trimmedLabel || !trimmedUrl) {
    errorEl.textContent = 'Both label and URL are required.';
    errorEl.classList.add('visible');
    return;
  }

  errorEl.classList.remove('visible');

  const link = {
    id: Date.now() + '_' + Math.random(),
    label: trimmedLabel,
    url: trimmedUrl,
  };

  links.push(link);
  saveLinks();
  renderLinks();

  document.getElementById('link-label-input').value = '';
  document.getElementById('link-url-input').value = '';
}

/**
 * Removes the quick link with the given id.
 */
function deleteLink(id) {
  links = links.filter(function (l) { return l.id !== id; });
  saveLinks();
  renderLinks();
}

/**
 * Loads the saved user name from Local Storage.
 * Sets userName to the trimmed value, or '' if absent/empty.
 */
function loadName() {
  const stored = localStorage.getItem('dashboard_name');
  const trimmed = stored ? stored.trim() : '';
  userName = trimmed;
}

/**
 * Saves the given name. Trims first; stores it when non-empty,
 * removes the key when empty. Refreshes the greeting immediately.
 * @param {string} name
 */
function saveName(name) {
  const trimmed = name.trim();
  if (trimmed) {
    userName = trimmed;
    localStorage.setItem('dashboard_name', trimmed);
  } else {
    userName = '';
    localStorage.removeItem('dashboard_name');
  }
  updateClock();
}

// ---------------------------------------------------------------------------
// Event Listeners
// ---------------------------------------------------------------------------

function bindEventListeners() {
  // Focus Timer
  document.getElementById('btn-start').addEventListener('click', startTimer);
  document.getElementById('btn-stop').addEventListener('click', stopTimer);
  document.getElementById('btn-reset').addEventListener('click', resetTimer);

  // To-Do List — Add task via button click
  document.getElementById('btn-add-task').addEventListener('click', function () {
    addTask(document.getElementById('task-input').value);
  });

  // To-Do List — Add task via Enter key on input
  document.getElementById('task-input').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      addTask(document.getElementById('task-input').value);
    }
  });

  // Quick Links — Add link via button click
  document.getElementById('btn-add-link').addEventListener('click', function () {
    addLink(
      document.getElementById('link-label-input').value,
      document.getElementById('link-url-input').value
    );
  });

  // Custom Name — Save name via button click
  document.getElementById('btn-save-name').addEventListener('click', function () {
    saveName(document.getElementById('name-input').value);
  });

  // Custom Name — Save name via Enter key on name input
  document.getElementById('name-input').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      saveName(document.getElementById('name-input').value);
    }
  });

  // Sort select — update sort order and re-render tasks
  document.getElementById('sort-select').addEventListener('change', function (e) {
    currentSort = e.target.value;
    renderTasks();
  });

  // Quick Links — delegated click handler for delete buttons
  document.getElementById('links-container').addEventListener('click', function (e) {
    const target = e.target;
    const id = target.getAttribute('data-id');
    const action = target.getAttribute('data-action');

    if (!id || !action) return;

    if (action === 'delete') {
      deleteLink(id);
    }
  });

  // To-Do List — delegated click handler for toggle, edit, save-edit, delete
  document.getElementById('task-list').addEventListener('click', function (e) {
    const target = e.target;
    const id = target.getAttribute('data-id');
    const action = target.getAttribute('data-action');

    if (!id || !action) return;

    if (action === 'toggle') {
      toggleTask(id);
    } else if (action === 'edit') {
      beginEditTask(id);
    } else if (action === 'save-edit') {
      const li = target.closest('li');
      const input = li ? li.querySelector('.task-edit-input') : null;
      const newTitle = input ? input.value : '';
      saveEditTask(id, newTitle);
    } else if (action === 'delete') {
      deleteTask(id);
    }
  });
}

// ---------------------------------------------------------------------------
// Initialisation
// ---------------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', function () {
  // Load persisted data
  loadTasks();
  loadLinks();
  loadName();

  // Render all widgets
  renderTasks();
  document.getElementById('sort-select').value = currentSort;
  renderLinks();
  updateClock();
  renderTimer();

  // Populate name input with any previously saved name
  document.getElementById('name-input').value = userName;

  // Start the clock tick
  setInterval(updateClock, 1000);

  // Focus timer — Stop button starts disabled
  document.getElementById('btn-stop').disabled = true;

  // Bind all event listeners
  bindEventListeners();
});
