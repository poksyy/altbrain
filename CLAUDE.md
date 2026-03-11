# AltBrain — Project Context for Claude Code

## What is this project?

**AltBrain** is a local-first, privacy-focused knowledge management app — a personal
alternative to Notion/Obsidian. 100% self-hosted, no cloud dependencies.
Single-user, Markdown-based, runs on a home NAS via Docker.

---

## Architecture (always keep this in mind)

### System layers — top to bottom

| # | Layer | Technology |
|---|-------|-----------|
| 01 | **Client** | Web browser — any device on LAN or via Tailscale |
| 02 | **Presentation** | React Router v7 (client-side) · React 19 · TypeScript 5.9 · Tailwind CSS v4 · shadcn/ui · TipTap v3 · Zustand v5 · TanStack Query v5 |
| 03 | **Application** | React Router v7 (server-side) · Node.js 20 · Loaders · Actions · Zod v4 · Puppeteer v24 |
| 04 | **Data Access** | Drizzle ORM v0.45 · Drizzle Kit · better-sqlite3 v12.6 |
| 05 | **Storage** | SQLite (`altbrain.db`) · WAL mode · FTS5 full-text search |

### Database schema (7 tables)

`pages` · `workspaces` · `databases` · `database_records` · `tags` · `page_tags` · `attachments`

- Markdown content lives in `pages.content` (text column), not as flat files
- Attachments stored on disk at `/app/uploads/`, path referenced in `attachments` table
- FTS5 index on `pages` for full-text search (Cmd+K)
- Backlinks (`[[page-name]]`) parsed on save and indexed

### Deployment

```
Browser (LAN / Tailscale)
  └── NAS (Synology / QNAP)
        ├── Docker Engine
        │     └── AltBrain Container (node:20-alpine, port 3000)
        │           ├── volume: /app/data     → /volume1/altbrain/data/
        │           └── volume: /app/uploads  → /volume1/altbrain/uploads/
        └── NAS Storage (persists across container updates)
```

### Key file paths

| File | Purpose |
|------|---------|
| `app/routes.ts` | Explicit route config (not file-system routing) |
| `app/root.tsx` | Root layout + error boundary |
| `app/db/schema.ts` | Drizzle ORM schema — source of truth for DB |
| `app/db/client.server.ts` | Database connection |
| `app/db/migrations/` | Auto-generated migrations |
| `app/components/ui/` | 14 shadcn/ui base components |
| `docs/architecture.html` | Visual architecture diagram (open in browser) |
| `drizzle.config.ts` | ORM configuration |
| `vite.config.ts` | Vite + React Router + Tailwind plugins |
| `Dockerfile` | Multi-stage build (Alpine Node 20) |
| `.env.example` | Environment variables reference |

---

## Development phases

- [x] **Phase 1** — Foundation (complete): scaffolding, schema, landing page, design system
- [ ] **Phase 2** — Core editing: TipTap integration, page CRUD
- [ ] **Phase 3** — Organization: tagging, search, workspaces
- [ ] **Phase 4** — Custom databases
- [ ] **Phase 5** — Advanced: backlinks, graph view, export/import
- [ ] **Phase 6** — Polish & deployment

---

## Conventions & preferences

- **No mocks in tests** — use real SQLite (in-memory or temp file)
- **No unnecessary abstractions** — solve the problem at hand, not hypothetical ones
- **Explicit routes** — routes are defined in `app/routes.ts`, not auto-discovered
- **Path alias** — `~/` maps to `./app/`
- **Language** — code and docs in English

---

## Architecture diagram

The visual diagram lives at `docs/architecture.html` (open in browser).
It covers two views: **System Architecture** and **Infrastructure & Deployment**.

### Updating the diagram

When the user says **"update the diagram"** (or similar), check what has changed
in the current session and edit `docs/architecture.html` accordingly:
- New routes → add to zone 02
- New dependencies → add to the relevant zone card
- Schema changes → update zone 05 tables
- Infrastructure changes → update the deployment diagram
- Then commit with: `git add docs/architecture.html && git commit -m "docs: update architecture diagram"`
