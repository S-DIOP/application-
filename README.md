# ✎ Noted. — Todo List App

A clean, handcrafted todo list application built with vanilla HTML, CSS, and JavaScript. Designed with a warm notebook/paper aesthetic — no frameworks, no dependencies.

![Preview](https://img.shields.io/badge/status-ready%20to%20deploy-brightgreen)
![Tech](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-blue)

---

## Features

- **Add tasks** — Type and press Enter or click the `+` button
- **Complete tasks** — Checkbox or click the task text; completed tasks show a red strikethrough
- **Delete tasks** — Hover a task to reveal the `✕` button (always visible on mobile)
- **Filter tasks** — Switch between All / Active / Done views
- **Clear completed** — Remove all done tasks in one click
- **Live stats** — See total, done, and remaining counts at a glance
- **LocalStorage persistence** — Tasks survive page refreshes
- **Animated interactions** — Smooth slide-in/out transitions on all actions
- **Fully responsive** — Works on desktop, tablet, and mobile

---

## Project Structure

```
noted-todo/
├── index.html   — App shell and markup
├── style.css    — Notebook-themed styles, animations, responsive layout
├── script.js    — All app logic: state, localStorage, DOM rendering
└── README.md    — This file
```

---

## Running Locally

No build step or server required. Simply open `index.html` in any modern browser:

```bash
# Option A — double-click index.html in your file manager

# Option B — use a local dev server (recommended)
npx serve .
# or
python3 -m http.server 8080
# then open http://localhost:8080
```

---

## Deploying to GitHub Pages

Follow these steps to publish your app for free on GitHub Pages:

### Step 1 — Create a GitHub repository

1. Go to [github.com](https://github.com) and sign in.
2. Click **New repository**.
3. Name it (e.g. `noted-todo`) and set it to **Public**.
4. Click **Create repository**.

### Step 2 — Push your files

```bash
# In your project folder:
git init
git add .
git commit -m "Initial commit — Noted. todo app"

# Replace YOUR_USERNAME and REPO_NAME:
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. In your repository, click **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**.

### Step 4 — Access your live app

After ~60 seconds, your app will be live at:

```
https://YOUR_USERNAME.github.io/REPO_NAME/
```

GitHub Pages will automatically rebuild whenever you push new commits to `main`.

---

## Customisation Tips

| What to change | Where |
|---|---|
| Accent color (red pen) | `--accent` / `--red-pen` in `style.css` |
| Fonts | Google Fonts `<link>` in `index.html` + font variables in `style.css` |
| localStorage key | `STORAGE_KEY` constant in `script.js` |
| Max task length | `maxlength` attribute on `<input>` in `index.html` |

---

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Requires ES6+.

---

*Built with intention. No frameworks were harmed.*
