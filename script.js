/**
 * NOTED. — script.js
 * Todo List App
 * Features: add, complete, delete tasks; filter; clear completed.
 * Persistence: localStorage.
 */

/* ─────────────────────────────────────────
   1. STATE & CONSTANTS
───────────────────────────────────────── */

const STORAGE_KEY = 'noted-tasks';

/**
 * In-memory task array. Each task:
 * { id: string, text: string, done: boolean }
 */
let tasks = [];

/** Currently active filter: 'all' | 'active' | 'done' */
let currentFilter = 'all';

/* ─────────────────────────────────────────
   2. DOM REFERENCES
───────────────────────────────────────── */

const taskForm    = document.getElementById('taskForm');
const taskInput   = document.getElementById('taskInput');
const taskList    = document.getElementById('taskList');
const emptyState  = document.getElementById('emptyState');
const clearDoneBtn = document.getElementById('clearDone');
const todayDate   = document.getElementById('todayDate');
const statTotal   = document.getElementById('statTotal');
const statDone    = document.getElementById('statDone');
const statLeft    = document.getElementById('statLeft');
const filterBtns  = document.querySelectorAll('.filter-btn');

/* ─────────────────────────────────────────
   3. PERSISTENCE — localStorage helpers
───────────────────────────────────────── */

/** Load tasks array from localStorage (returns [] if nothing saved). */
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

/** Save current tasks array to localStorage. */
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/* ─────────────────────────────────────────
   4. RENDER
───────────────────────────────────────── */

/**
 * Re-render the full task list based on
 * the current tasks array and active filter.
 */
function render() {
  // Determine which tasks to show
  const visible = tasks.filter(t => {
    if (currentFilter === 'active') return !t.done;
    if (currentFilter === 'done')   return  t.done;
    return true;
  });

  // Update stats
  const doneCount  = tasks.filter(t => t.done).length;
  const totalCount = tasks.length;
  const leftCount  = totalCount - doneCount;

  statTotal.textContent = `${totalCount} task${totalCount !== 1 ? 's' : ''}`;
  statDone.textContent  = `${doneCount} done`;
  statLeft.textContent  = `${leftCount} left`;

  // Empty state visibility
  emptyState.hidden = visible.length > 0;

  // Clear and repopulate list
  taskList.innerHTML = '';
  visible.forEach(task => {
    taskList.appendChild(createTaskElement(task));
  });
}

/**
 * Build and return a <li> element for a given task object.
 * @param {{ id: string, text: string, done: boolean }} task
 * @returns {HTMLLIElement}
 */
function createTaskElement(task) {
  const li = document.createElement('li');
  li.className = `task-item${task.done ? ' done' : ''}`;
  li.dataset.id = task.id;

  // ── Checkbox ──
  const checkbox = document.createElement('input');
  checkbox.type      = 'checkbox';
  checkbox.className = 'task-checkbox';
  checkbox.checked   = task.done;
  checkbox.setAttribute('aria-label', `Mark "${task.text}" as ${task.done ? 'incomplete' : 'complete'}`);
  checkbox.addEventListener('change', () => toggleTask(task.id));

  // ── Label ──
  const label = document.createElement('span');
  label.className   = 'task-label';
  label.textContent = task.text;
  // Clicking the text also toggles
  label.addEventListener('click', () => toggleTask(task.id));

  // ── Delete button ──
  const del = document.createElement('button');
  del.className = 'task-delete';
  del.innerHTML = '✕';
  del.setAttribute('aria-label', `Delete "${task.text}"`);
  del.addEventListener('click', () => deleteTask(task.id, li));

  li.append(checkbox, label, del);
  return li;
}

/* ─────────────────────────────────────────
   5. TASK OPERATIONS
───────────────────────────────────────── */

/**
 * Add a new task with the given text.
 * @param {string} text
 */
function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const task = {
    id:   Date.now().toString(36) + Math.random().toString(36).slice(2),
    text: trimmed,
    done: false
  };

  tasks.push(task);
  saveTasks();
  render();
}

/**
 * Toggle the done state of a task by id.
 * @param {string} id
 */
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  task.done = !task.done;
  saveTasks();
  render();
}

/**
 * Delete a task by id, with a brief exit animation.
 * @param {string} id
 * @param {HTMLLIElement} el — the list item element (for animation)
 */
function deleteTask(id, el) {
  // Add exit animation class, then remove from state after it finishes
  el.classList.add('removing');
  el.addEventListener('animationend', () => {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    render();
  }, { once: true });
}

/**
 * Remove all completed tasks at once.
 */
function clearCompleted() {
  // Animate all done items out before removing them
  const doneItems = taskList.querySelectorAll('.task-item.done');

  if (doneItems.length === 0) return;

  let settled = 0;
  doneItems.forEach(li => {
    li.classList.add('removing');
    li.addEventListener('animationend', () => {
      settled++;
      if (settled === doneItems.length) {
        tasks = tasks.filter(t => !t.done);
        saveTasks();
        render();
      }
    }, { once: true });
  });
}

/* ─────────────────────────────────────────
   6. FILTER
───────────────────────────────────────── */

/**
 * Switch the active filter and re-render.
 * @param {'all'|'active'|'done'} filter
 */
function setFilter(filter) {
  currentFilter = filter;

  // Update active tab styling
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
    btn.setAttribute('aria-selected', btn.dataset.filter === filter);
  });

  render();
}

/* ─────────────────────────────────────────
   7. DATE DISPLAY
───────────────────────────────────────── */

/** Show today's date in the header (e.g. "Saturday, March 14") */
function showDate() {
  const now = new Date();
  const opts = { weekday: 'long', month: 'long', day: 'numeric' };
  todayDate.textContent = now.toLocaleDateString('en-US', opts);
}

/* ─────────────────────────────────────────
   8. EVENT LISTENERS
───────────────────────────────────────── */

// Form submit — add task
taskForm.addEventListener('submit', e => {
  e.preventDefault();
  addTask(taskInput.value);
  taskInput.value = '';
  taskInput.focus();
});

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

// Clear completed
clearDoneBtn.addEventListener('click', clearCompleted);

/* ─────────────────────────────────────────
   9. INIT
───────────────────────────────────────── */

tasks = loadTasks();
showDate();
render();
