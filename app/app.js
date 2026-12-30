'use strict';

const $ = (selector) => document.querySelector(selector);
const loginSection = $('#login-section');
const boardSection = $('#board-section');
const loginError = $('[data-cy="login-error"]');
const taskError = $('[data-cy="task-error"]');
const taskList = $('[data-cy="task-list"]');
const emptyState = $('[data-cy="empty-state"]');
const taskCount = $('[data-cy="task-count"]');

let filter = 'all';
let tasks = load('playground.tasks', []);

function load(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) || typeof value === 'string' ? value : fallback;
  } catch {
    return fallback;
  }
}

function saveTasks() {
  localStorage.setItem('playground.tasks', JSON.stringify(tasks));
}

function showBoard(email) {
  loginSection.hidden = true;
  boardSection.hidden = false;
  $('[data-cy="welcome"]').textContent = `Signed in as ${email}`;
  render();
}

function showLogin() {
  boardSection.hidden = true;
  loginSection.hidden = false;
}

$('#login-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const email = $('[data-cy="email"]').value.trim();
  const password = $('[data-cy="password"]').value;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    loginError.textContent = 'Enter a valid email address.';
    loginError.hidden = false;
    return;
  }
  if (password.length < 6) {
    loginError.textContent = 'Password must have at least 6 characters.';
    loginError.hidden = false;
    return;
  }

  loginError.hidden = true;
  localStorage.setItem('playground.user', JSON.stringify(email));
  showBoard(email);
});

$('[data-cy="logout-button"]').addEventListener('click', () => {
  localStorage.removeItem('playground.user');
  showLogin();
});

$('#task-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = $('[data-cy="task-input"]');
  const title = input.value.trim();

  if (!title) {
    taskError.textContent = 'Task title cannot be empty.';
    taskError.hidden = false;
    return;
  }

  taskError.hidden = true;
  tasks.push({ id: Date.now(), title, done: false });
  input.value = '';
  saveTasks();
  render();
});

taskList.addEventListener('click', (event) => {
  const item = event.target.closest('[data-task-id]');
  if (!item) return;
  const id = Number(item.dataset.taskId);

  if (event.target.matches('[data-cy="toggle-task"]')) {
    tasks = tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
  }
  if (event.target.matches('[data-cy="delete-task"]')) {
    tasks = tasks.filter((task) => task.id !== id);
  }
  saveTasks();
  render();
});

for (const name of ['all', 'active', 'done']) {
  $(`[data-cy="filter-${name}"]`).addEventListener('click', () => {
    filter = name;
    document.querySelectorAll('.chip').forEach((chip) => chip.classList.remove('active'));
    $(`[data-cy="filter-${name}"]`).classList.add('active');
    render();
  });
}

function render() {
  const visible = tasks.filter((task) =>
    filter === 'all' ? true : filter === 'done' ? task.done : !task.done,
  );

  taskList.innerHTML = visible
    .map(
      (task) => `
        <li data-cy="task-item" data-task-id="${task.id}" class="${task.done ? 'done' : ''}">
          <label>
            <input data-cy="toggle-task" type="checkbox" ${task.done ? 'checked' : ''} />
            <span data-cy="task-title">${escapeHtml(task.title)}</span>
          </label>
          <button data-cy="delete-task" type="button" class="ghost" aria-label="Delete task">✕</button>
        </li>`,
    )
    .join('');

  emptyState.hidden = visible.length > 0;
  const done = tasks.filter((task) => task.done).length;
  taskCount.textContent = `${done} of ${tasks.length} tasks done`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

const savedUser = load('playground.user', null);
if (typeof savedUser === 'string' && savedUser) {
  showBoard(savedUser);
} else {
  showLogin();
}
