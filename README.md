# ✅ Todo App

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![No dependencies](https://img.shields.io/badge/dependencies-none-brightgreen)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

A simple, responsive to-do app built with plain **HTML, CSS, and JavaScript** — no libraries, no CDN links, and no build step. Your tasks are saved in your browser with `localStorage`, so your list is still there when you come back.

## ✨ Features

- **Add tasks** — type a task and press Enter or click **Add**
- **Edit tasks** — double-click a task (or click **Edit**), then press Enter to save or Esc to cancel; saving an empty edit deletes the task
- **Complete tasks** — tick the checkbox to mark a task done (it gets struck through)
- **Delete tasks** — remove a single task with its **Delete** button
- **Filters** — view **All**, **Active**, or **Completed** tasks
- **Clear completed** — remove every finished task in one click
- **Items-left counter** — always see how many tasks are still active
- **Persistence** — tasks are stored in `localStorage` and restored on reload
- **Responsive design** — works nicely on phones, tablets, and desktops
- **Accessible** — labelled controls, keyboard-friendly editing, and visible focus states
- **Zero dependencies** — no external CDN, fonts, or packages

## 🚀 Run it

### Option 1: Open the file directly

Clone or download this repository, then open `index.html` in your browser:

```bash
git clone https://github.com/Abhi7849/todo-app-web.git
cd todo-app-web
# then open index.html in your browser
```

### Option 2: Serve it locally (recommended)

```bash
git clone https://github.com/Abhi7849/todo-app-web.git
cd todo-app-web
python3 -m http.server 8000
```

Then visit <http://localhost:8000> in your browser. Press `Ctrl+C` in the terminal to stop the server.

> On Windows, `python -m http.server 8000` may work instead of `python3`.

## 🗂️ Project structure

```text
todo-app-web/
├── index.html   # Page markup
├── style.css    # Responsive styling
├── app.js       # App logic + localStorage persistence
├── README.md
├── LICENSE
└── .gitignore
```

## 🛠️ How it works

- Tasks are kept in a JavaScript array of `{ id, text, completed }` objects.
- Every change (add, edit, toggle, delete, clear) re-renders the list and saves it to `localStorage` under the key `todo-app-web-v1`.
- Task text is inserted with `textContent`, so typed HTML is shown as plain text rather than run as code.

## 📄 License

This project is licensed under the [MIT License](LICENSE).

Made by [Abhishek Pradhan G](https://github.com/Abhi7849).
