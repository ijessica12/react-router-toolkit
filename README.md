# React Router Starter — Moringa School Capstone

A minimal working example of React Router v6 with Home, About, and 404 pages.

## Prerequisites

- Node.js v18+ → https://nodejs.org
- npm v9+

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

## What to expect

- A dark navigation bar with Home and About links.
- Clicking links changes the URL — no page reload.
- Typing any other URL (e.g. `/xyz`) shows a 404 page.
- The active nav link is highlighted in blue.

## Project structure

```
src/
├── pages/
│   ├── Home.jsx       — Home page component
│   ├── About.jsx      — About page component
│   └── NotFound.jsx   — 404 catch-all page
├── App.jsx            — Route definitions + nav bar
└── main.jsx           — Entry point with BrowserRouter
```

## Key concepts demonstrated

| Concept | Where |
|---|---|
| `BrowserRouter` wraps the app | `main.jsx` |
| `Routes` + `Route` declarations | `App.jsx` |
| `NavLink` with active styling | `App.jsx` |
| `end` prop to prevent over-matching | `App.jsx` (Home link) |
| Catch-all `path='*'` for 404 | `App.jsx` |
| `Link` for navigation | `NotFound.jsx` |
