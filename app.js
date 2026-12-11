"use strict";

const STORAGE_KEY = "todo-app-web-v1";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");
const itemsLeft = document.getElementById("items-left");
const clearCompletedButton = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter");

let todos = loadTodos();
let currentFilter = "all";
let editingId = null;

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (todo) =>
        todo &&
        typeof todo.id === "string" &&
        typeof todo.text === "string" &&
        typeof todo.completed === "boolean"
    );
  } catch (error) {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

function visibleTodos() {
  if (currentFilter === "active") return todos.filter((todo) => !todo.completed);
  if (currentFilter === "completed") return todos.filter((todo) => todo.completed);
  return todos;
}

function emptyMessage() {
  if (todos.length === 0) return "No tasks yet. Add your first one above.";
  if (currentFilter === "active") return "Nothing active — everything is done. Nice work!";
  if (currentFilter === "completed") return "No completed tasks yet. Tick one off to see it here.";
  return "No tasks to show.";
}

function render() {
  list.innerHTML = "";

  visibleTodos().forEach((todo) => {
    const item = document.createElement("li");
    item.className = "todo-item" + (todo.completed ? " is-completed" : "");
    item.dataset.id = todo.id;

    const toggle = document.createElement("input");
    toggle.type = "checkbox";
    toggle.className = "todo-item__toggle";
    toggle.checked = todo.completed;
    toggle.setAttribute(
      "aria-label",
      todo.completed ? "Mark \"" + todo.text + "\" as active" : "Mark \"" + todo.text + "\" as completed"
    );
    toggle.addEventListener("change", () => toggleTodo(todo.id));

    item.appendChild(toggle);

    if (editingId === todo.id) {
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.className = "todo-item__edit-input";
      editInput.value = todo.text;
      editInput.maxLength = 200;
      editInput.setAttribute("aria-label", "Edit task");

      let finished = false;
      const finish = (save) => {
        if (finished) return;
        finished = true;
        if (save) {
          updateTodo(todo.id, editInput.value);
        } else {
          editingId = null;
          render();
        }
      };

      editInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") finish(true);
        if (event.key === "Escape") finish(false);
      });
      editInput.addEventListener("blur", () => finish(true));

      const saveButton = document.createElement("button");
      saveButton.type = "button";
      saveButton.className = "icon-button";
      saveButton.textContent = "Save";
      saveButton.setAttribute("aria-label", "Save changes to \"" + todo.text + "\"");
      // mousedown fires before blur, so the edit is saved exactly once.
      saveButton.addEventListener("mousedown", (event) => {
        event.preventDefault();
        finish(true);
      });

      item.append(editInput, saveButton);
      list.appendChild(item);
      editInput.focus();
      editInput.select();
      return;
    }

    const text = document.createElement("span");
    text.className = "todo-item__text";
    text.textContent = todo.text;
    text.title = "Double-click to edit";
    text.addEventListener("dblclick", () => startEditing(todo.id));

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "icon-button";
    editButton.textContent = "Edit";
    editButton.setAttribute("aria-label", "Edit \"" + todo.text + "\"");
    editButton.addEventListener("click", () => startEditing(todo.id));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "icon-button icon-button--delete";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete \"" + todo.text + "\"");
    deleteButton.addEventListener("click", () => deleteTodo(todo.id));

    item.append(text, editButton, deleteButton);
    list.appendChild(item);
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;
  itemsLeft.textContent = activeCount + (activeCount === 1 ? " item left" : " items left");

  emptyState.textContent = emptyMessage();
  emptyState.hidden = visibleTodos().length > 0;

  clearCompletedButton.disabled = !todos.some((todo) => todo.completed);

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function addTodo(text) {
  todos.push({ id: createId(), text: text, completed: false });
  saveTodos();
  render();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  render();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  if (editingId === id) editingId = null;
  saveTodos();
  render();
}

function startEditing(id) {
  editingId = id;
  render();
}

function updateTodo(id, rawText) {
  const text = rawText.trim();
  editingId = null;
  if (text === "") {
    // Saving an empty edit removes the task.
    todos = todos.filter((todo) => todo.id !== id);
  } else {
    todos = todos.map((todo) => (todo.id === id ? { ...todo, text: text } : todo));
  }
  saveTodos();
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  addTodo(text);
  input.value = "";
  input.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

clearCompletedButton.addEventListener("click", () => {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
});

render();
