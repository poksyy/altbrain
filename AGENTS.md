# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Build & Dev Commands

- `npm install` — install dependencies
- `npm run dev` — start dev server with HMR (http://localhost:5173)
- `npm run build` — production build via `react-router build`
- `npm run start` — serve production build via `react-router-serve`
- `npm run typecheck` — run typegen + TypeScript type checking (`react-router typegen && tsc`)

There is no test runner or linter configured yet.

## Architecture

This is a **React Router v7** full-stack app with **server-side rendering** enabled (`react-router.config.ts` → `ssr: true`). It uses Vite as the build tool and Tailwind CSS v4 for styling.

### Routing

Routes are defined explicitly in `app/routes.ts` using the `@react-router/dev/routes` helpers (not file-system routing). Each route points to a component file in `app/routes/`. Currently there is a single index route → `app/routes/home.tsx`.

### Type-safe routes

React Router v7 generates route-specific types under `.react-router/types/`. Route modules import their types from `./+types/<route>` (e.g. `import type { Route } from "./+types/home"`). Run `npm run typecheck` (which calls `react-router typegen`) to regenerate these types after changing routes.

### Path alias

`~/` is aliased to `./app/` via `tsconfig.json` paths + `vite-tsconfig-paths`. Use `~/` imports when referencing app code from other app files.

### Styling

Tailwind CSS v4 is configured via the Vite plugin (`@tailwindcss/vite`). Global styles live in `app/app.css` which is imported in `app/root.tsx`. The app uses the Inter font loaded from Google Fonts.

### Layout

`app/root.tsx` defines the root `Layout` (html/head/body shell), the `App` component (renders `<Outlet />`), and a global `ErrorBoundary`.

### Docker

The Dockerfile uses a multi-stage build (Node 20 Alpine). Production container runs on port 3000.
