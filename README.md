# mini-dashboard

A fully reactive **Single Page Application** exported as a single **Web Component** (`<mini-dashboard>`). Built to demonstrate how the full React ecosystem — Redux Toolkit, React Router, and native `fetch` — can be bundled into a framework-agnostic custom element that drops into any plain HTML page.

---

## What It Is

This project is a learning exercise in the React Web Components pattern. The key idea: **React runs entirely inside a Shadow DOM**. The host page sees only a single custom element tag and communicates with it through HTML attributes and DOM events.

```html
<!-- All of this is just one tag from the host page's perspective -->
<mini-dashboard
  api-base="https://jsonplaceholder.typicode.com"
  user-id="1"
  theme="dark">
</mini-dashboard>
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI | React 19 + TypeScript |
| State | Redux Toolkit (5 slices) |
| Routing | React Router v7 (`MemoryRouter`) |
| Data fetching | Native `fetch` (no axios) |
| Styling | Tailwind CSS v4 (injected inline into Shadow DOM) |
| Build | Vite (library mode → single `.es.js` bundle) |
| Testing | Playwright (E2E, 32 tests) |

---

## Architecture

```
Host HTML page
│
└── <mini-dashboard>          Custom Element (Shadow DOM boundary)
    │
    ├── Tailwind CSS           Injected inline — styles are self-contained
    │
    └── React App
        ├── Redux Provider     Global store (module singleton)
        │   ├── themeSlice     dark / light — driven by HTML attribute
        │   ├── userSlice      fetched from API on mount
        │   ├── metricsSlice   todos + posts → derived counts
        │   ├── notificationsSlice  unread count, mark-as-read
        │   └── uiSlice        sidebar collapsed, current route label
        │
        └── MemoryRouter       In-component routing (URL bar stays clean)
            ├── /              Overview     — metric cards + activity feed
            ├── /analytics     Analytics    — stat cards + paginated data table
            ├── /notifications Notifications — list, mark read
            └── /settings      Settings     — theme picker + profile
```

---

## Custom Events (Host Page API)

The component fires three DOM events that pierce the Shadow DOM boundary (`composed: true`) and reach the host page:

| Event | `detail` payload | When it fires |
|---|---|---|
| `component-ready` | `{ userId: string }` | After initial API fetch completes |
| `navigation-changed` | `{ route: string }` | On every internal route change |
| `logout-requested` | `{}` | When the user clicks Logout |

```js
document.getElementById('dashboard').addEventListener('logout-requested', () => {
  // Handle auth in the host page
});
```

---

## HTML Attributes

| Attribute | Type | Description |
|---|---|---|
| `api-base` | string | Base URL for all API calls |
| `user-id` | number | Which user to load (1–10 for JSONPlaceholder) |
| `theme` | `dark` \| `light` | Initial theme. Can be changed at runtime. |

Changing an attribute after mount is supported — `attributeChangedCallback` syncs the change into Redux automatically.

---

## Project Structure

```
src/
├── api/
│   ├── client.ts               Native fetch wrapper + setBaseURL()
│   ├── userApi.ts
│   ├── metricsApi.ts
│   └── notificationsApi.ts
├── store/
│   ├── index.ts                configureStore — module-level singleton
│   └── slices/                 themeSlice, uiSlice, userSlice, metricsSlice, notificationsSlice
├── components/
│   ├── layout/                 AppShell, Sidebar, Header
│   └── ui/                     MetricCard, ActivityFeed, DataTable, NotificationBell,
│                               ThemeToggle, UserAvatar, NavigationEventEmitter, Loader
├── pages/                      Overview, Analytics, Notifications, Settings
├── app.tsx                     Provider + MemoryRouter + Routes
├── mini-dashboard-element.tsx  Custom Element class (the Web Component bridge)
└── main.tsx                    customElements.define('mini-dashboard', ...)

tests/
├── helpers.ts                  Mock API data + shared setup utilities
├── overview.spec.ts
├── navigation.spec.ts
├── notifications.spec.ts
├── settings.spec.ts
└── custom-events.spec.ts
```

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Build the Web Component bundle

```bash
npm run build
# Output: dist/mini-dashboard.es.js
```

### Copy the bundle to the HTML consumer directory

```bash
cp dist/mini-dashboard.es.js ../html-plus-react-components/dist/
```

### Serve and open the demo

```bash
# From the html-plus-react-components directory
npx serve . -p 5100
# Then open: http://localhost:5100/mini-dashboard.html
```

---

## Running Tests

The test suite uses Playwright (E2E tests — real Chromium browser, mocked API).

```bash
npm test              # Headless — fast, CI-friendly
npm run test:headed   # Watch the browser run each test
npm run test:ui       # Playwright's interactive UI mode
```

> **Note:** Tests require the bundle to be built first (`npm run build`) and the built file to be copied to the html-plus-react-components `dist/` directory.

The Playwright config starts its own server automatically on port 5101. If that port is already in use, it will reuse the existing server.

---

## Key Concepts Demonstrated

- **React inside Shadow DOM** — Tailwind CSS injected as an inline `<style>` tag so it's fully encapsulated
- **Redux as a module singleton** — the store is created once at the module level; multiple `<mini-dashboard>` instances on the same page share state
- **MemoryRouter** — routing works entirely in JS memory; the browser URL bar doesn't change (correct for an embeddable widget)
- **`composed: true` on CustomEvents** — allows events to bubble out of the Shadow DOM boundary to the host page
- **Attribute-driven Redux** — `attributeChangedCallback` dispatches directly to the store, so `element.setAttribute('theme', 'light')` re-renders the entire app instantly
