# Getting Started with React Router — A Beginner's Toolkit

> **Moringa School Capstone | 2025**
> Client-Side Routing for Modern React Applications

---

## 1. Title & Objective

**Technology:** React Router v6

**Why I chose it:**
- Single-page applications need navigation without full-page reloads — React Router solves this.
- It is the most widely-used routing library in the React ecosystem.
- Learning it is a prerequisite for nearly every React developer role.
- Backed by the Remix team — excellent long-term support.

**End goal:** Build and run a multi-page React SPA with Home, About, and 404 pages connected by a navigation bar — with zero page reloads.

---

## 2. Quick Summary of the Technology

**React Router** is a declarative, component-based routing library for React. It maps URL paths to React components, enabling navigation between views without reloading the page from the server.

**Where it's used:** Any React single-page application — dashboards, e-commerce sites, social platforms, admin panels.

**Real-world example:** GitHub's repository browser uses client-side routing. Clicking between Code, Issues, and Pull Requests updates the URL and view instantly — no server round-trip.

### Key Concepts

| Component / Hook | Purpose |
|---|---|
| `<BrowserRouter>` | Wraps the app; provides routing context using the History API |
| `<Routes>` | Container that picks the best-matching `<Route>` |
| `<Route>` | Maps a URL path to a component |
| `<Link>` | Renders an `<a>` tag that navigates without page reload |
| `<NavLink>` | Like `<Link>` but adds an active CSS class automatically |
| `useNavigate()` | Hook for programmatic navigation |
| `useParams()` | Hook to read dynamic URL parameters like `:id` |
| `<Outlet>` | Renders nested child routes inside a parent layout |

---

## 3. System Requirements

| Requirement | Details |
|---|---|
| OS | Windows 10+, macOS 10.15+, or Ubuntu 20.04+ |
| Node.js | v18 or higher (LTS recommended) |
| npm | v9+ (bundled with Node) |
| Editor | VS Code (recommended) + ES7 React snippets extension |
| Browser | Chrome or Firefox with React DevTools |
| Terminal | Any shell: bash, zsh, PowerShell, Git Bash |

> **Verify:** Run `node -v && npm -v` — both should print a version number.

---

## 4. Installation & Setup Instructions

### Step 1 — Create a Vite + React project

```bash
npm create vite@latest my-router-app -- --template react
cd my-router-app
npm install
```

### Step 2 — Install React Router DOM

```bash
npm install react-router-dom
```

### Step 3 — Verify package.json

Open `package.json`. You should see:

```json
"dependencies": {
  "react": "^18.x.x",
  "react-dom": "^18.x.x",
  "react-router-dom": "^6.x.x"
}
```

### Step 4 — Clear boilerplate

Delete the contents of `src/App.jsx` and `src/App.css` — you'll replace them next.

---

## 5. Minimal Working Example

**What it does:** A 3-page SPA with a shared nav bar. Clicking links changes the URL and swaps the page component — no refresh. An asterisk route catches unknown URLs and shows a 404 page.

### File structure

```
my-router-app/
├── src/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

### `src/main.jsx` — Wrap the app with BrowserRouter

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'  // 1. Import BrowserRouter
import App from './App'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>   {/* 2. Wrap the entire app */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
```

### `src/App.jsx` — Define routes

```jsx
import { Routes, Route, NavLink } from 'react-router-dom'
import Home     from './pages/Home'
import About    from './pages/About'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      {/* Navigation bar — shared across all pages */}
      <nav style={{ display:'flex', gap:'1rem', padding:'1rem', background:'#1e3a5f' }}>
        <NavLink to='/'      style={navStyle} end>Home</NavLink>
        <NavLink to='/about' style={navStyle}>About</NavLink>
      </nav>

      {/* Route declarations */}
      <Routes>
        <Route path='/'       element={<Home />} />
        <Route path='/about'  element={<About />} />
        <Route path='*'       element={<NotFound />} />  {/* Catch-all 404 */}
      </Routes>
    </>
  )
}

// Helper: highlight the active nav link
const navStyle = ({ isActive }) => ({
  color: isActive ? '#93c5fd' : 'white',
  fontWeight: isActive ? 'bold' : 'normal',
  textDecoration: 'none',
})
```

### `src/pages/Home.jsx`

```jsx
export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Welcome Home 🏠</h1>
      <p>You are on the home page.</p>
    </main>
  )
}
```

### `src/pages/About.jsx`

```jsx
export default function About() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>About 📖</h1>
      <p>This app demonstrates React Router v6 client-side routing.</p>
    </main>
  )
}
```

### `src/pages/NotFound.jsx`

```jsx
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>404 — Page Not Found 😕</h1>
      <Link to='/'>Go back home</Link>
    </main>
  )
}
```

### Run the app

```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

**Expected output:**
- The nav bar is visible on every page.
- Clicking "About" changes the URL to `/about` and renders the About component.
- Typing `/anything-else` shows the 404 page.
- No page reloads occur at any point.

---

## 6. AI Prompt Journal

All prompts were used via **ai.moringaschool.com** (Claude Sonnet).

---

### Prompt 1 — Getting the Big Picture

**Prompt used:**
> "Explain React Router v6 to a complete beginner. What problem does it solve, what are the key components I need to know, and give me one real-world analogy."

**AI response summary:**
The AI explained that without a router, React apps can only show one view — like a book with only one page. React Router acts as a table of contents, mapping URL paths to page components. Key analogy: *"BrowserRouter is the book cover; each Route is a chapter."* It introduced BrowserRouter, Routes, Route, and Link clearly. It also warned me to use v6 syntax (Routes wrapping Route), not v5's Switch — which saved me from a very common beginner mistake.

**Evaluation:** Extremely helpful. The analogy made the mental model click immediately. Rating: **5/5**

---

### Prompt 2 — Scaffold the Setup

**Prompt used:**
> "Give me step-by-step instructions to set up a new Vite + React project with React Router v6 installed. Include the terminal commands and the minimum file structure I need to create."

**AI response summary:**
Provided the exact npm commands and a `src/pages/` folder structure. Explained why BrowserRouter must wrap the app in `main.jsx`, not just `App.jsx`. One small issue: the AI initially suggested `index.js` instead of `main.jsx` which Vite uses — a follow-up prompt corrected this.

**Evaluation:** Very helpful. Saved ~30 minutes of doc reading. Rating: **4/5**

---

### Prompt 3 — NavLink Active Styling

**Prompt used:**
> "How do I style the active navigation link differently in React Router v6? Show me how to use NavLink with a style function to highlight the current page link."

**AI response summary:**
Showed the NavLink `style` prop pattern with `isActive` boolean. Crucially explained the `end` prop on the Home link to prevent it matching all routes starting with `/`. This is a very common bug that would have taken me hours to debug.

**Evaluation:** Excellent. The `end` prop detail was something I would have missed entirely. Rating: **5/5**

---

### Prompt 4 — Dynamic Routes

**Prompt used:**
> "How do I create a dynamic route in React Router v6 that shows a user's profile page? The URL should look like /users/42. Show me how to define the route and read the id parameter inside the component."

**AI response summary:**
Demonstrated `:id` URL parameter syntax in `Route path`, and the `useParams()` hook to read it. Also showed how to link to dynamic routes using template literals in the `to` prop.

**Evaluation:** Clear and practical. Used a realistic scenario I could relate to. Rating: **5/5**

---

### Prompt 5 — Debugging an Error

**Prompt used:**
> "I am getting this error: 'You should not render a Router inside another Router'. What does this mean and how do I fix it?"

**AI response summary:**
Identified that BrowserRouter was placed in both `main.jsx` and `App.jsx`. Fix: keep BrowserRouter only in `main.jsx`. Also explained that testing libraries like React Testing Library inject their own MemoryRouter, which causes the same error in tests.

**Evaluation:** Perfect diagnosis from just the error message. App went from broken to working in under 2 minutes. Rating: **5/5**

---

## 7. Common Issues & Fixes

### `You should not render a <Router> inside another <Router>`
**Cause:** BrowserRouter appears in both `main.jsx` and `App.jsx`.
**Fix:** Keep BrowserRouter only in `main.jsx`.

---

### All NavLinks appear active simultaneously
**Cause:** The Home NavLink (`to='/'`) matches every URL since all paths start with `/`.
**Fix:** Add the `end` prop:
```jsx
<NavLink to="/" end>Home</NavLink>
```

---

### `Module not found: react-router-dom`
**Cause:** Package not installed, or `node_modules` was deleted.
**Fix:**
```bash
npm install react-router-dom
```

---

### Blank page with no errors
**Cause:** Missing import of `Routes`/`Route`, or BrowserRouter is not wrapping the app.
**Fix:** Check imports in `App.jsx` and verify `main.jsx` wraps `<App>` in `<BrowserRouter>`.

---

### Page works on `/` but refreshing `/about` gives a 404
**Cause:** The production server doesn't know to serve `index.html` for all paths.
**Fix (Vite dev):** Works automatically.
**Fix (Nginx production):** Add `try_files $uri /index.html` to your server config.

---

### `useParams()` returns undefined
**Cause:** The Route path doesn't define the parameter (e.g., `path='/users'` instead of `path='/users/:id'`).
**Fix:** Add `:paramName` to the Route path.

---

## 8. References

### Official Documentation
- React Router v6 — https://reactrouter.com/en/main
- React Official Docs — https://react.dev
- Vite Documentation — https://vitejs.dev

### Tutorials & Videos
- Web Dev Simplified — React Router v6 Tutorial (YouTube)
- Traversy Media — React Router 6 Crash Course (YouTube)
- Scrimba — Learn React Router (interactive)

### Helpful Articles
- Upgrading from v5 to v6 — https://reactrouter.com/en/main/upgrading/v5
- StackOverflow: react-router tag — https://stackoverflow.com/questions/tagged/react-router
- Kent C. Dodds — How client-side routing works — https://kentcdodds.com
