# AltBrain - Technical Specifications

> Your alternative brain - local, private, powerful

## Project Overview

**AltBrain** is a local-first, privacy-focused knowledge management and productivity application. A personal alternative to Notion/Obsidian built with modern web technologies, running entirely on localhost with optional Docker deployment.

**Core Philosophy:**
- 100% local and private
- Markdown-based
- Minimal and fast
- Customizable databases
- No limits, no subscriptions

---

## Technology Stack

### Frontend

**Framework & Core:**
- **React Router** (v7+) - Full-stack React framework (evolution of Remix)
- **TypeScript** - Type safety end-to-end
- **Vite** - Build tool and dev server
- **React 19** - UI library

**UI & Styling:**
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Minimalist, accessible UI components
- **Radix UI** - Headless UI primitives
- **Lucide React** - Minimalist icon set

**Editor & Content:**
- **TipTap** - Rich text editor with Markdown support
  - StarterKit extension
  - TaskList/TaskItem extensions
  - Table extension
  - Code block with syntax highlighting
- **Remark/Rehype** - Markdown processing

**State Management:**
- **Zustand** - Lightweight state management
- **TanStack Query** (React Query) - Server state management

**Visualization:**
- **Recharts** - Charts for habit tracking and analytics
- **React Flow** - Graph view for note connections

### Backend

**Runtime & Framework:**
- **Node.js 20+** - JavaScript runtime
- **React Router** (v7+) - Server-side rendering and API routes
- **TypeScript** - Type safety

**Database:**
- **SQLite** - File-based SQL database
  - Primary DB for simplicity
  - FTS5 extension for full-text search
- **Drizzle ORM** - Type-safe SQL query builder
  - Auto-migrations
  - Type inference from schema

**Alternative (if scaling needed):**
- **PostgreSQL** - Production-grade relational database

**File Processing:**
- **Puppeteer** - PDF generation from HTML
- **Sharp** - Image processing and optimization

**Validation & Security:**
- **Zod** - Schema validation
- **Helmet** - Security headers
- **CSRF protection** - Built into Remix

### Development Tools

**Code Quality:**
- **ESLint** - Linting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking

**Testing:**
- **Vitest** - Unit testing
- **Testing Library** - Component testing
- **Playwright** - E2E testing

**Build & Deploy:**
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **GitHub Actions** - CI/CD (optional)

### Database Schema (Drizzle)

```typescript
// Core Tables

workspaces
  - id: string (uuid)
  - name: string
  - icon: string (emoji)
  - created_at: timestamp

pages
  - id: string (uuid)
  - workspace_id: string (FK)
  - parent_id: string (FK, nullable) // for hierarchy
  - title: string
  - content: text (markdown)
  - type: enum ('note', 'database', 'habit', 'todo')
  - metadata: json (flexible data)
  - created_at: timestamp
  - updated_at: timestamp

databases
  - id: string (uuid)
  - page_id: string (FK)
  - schema: json // column definitions

database_records
  - id: string (uuid)
  - database_id: string (FK)
  - data: json // flexible row data
  - created_at: timestamp
  - updated_at: timestamp

tags
  - id: string (uuid)
  - name: string
  - color: string (hex)

page_tags (many-to-many)
  - page_id: string (FK)
  - tag_id: string (FK)

attachments
  - id: string (uuid)
  - page_id: string (FK)
  - filename: string
  - filepath: string
  - mime_type: string
  - size: integer
  - created_at: timestamp
```

### File Structure

```
altbrain/
├── app/
│   ├── routes/                    # React Router routes (pages + API)
│   │   ├── _index.tsx            # Dashboard
│   │   ├── _layout.tsx           # App layout with sidebar
│   │   ├── workspace.$id.tsx     # Workspace view
│   │   ├── page.$id.tsx          # Page editor
│   │   ├── database.$id.tsx      # Database view
│   │   └── api/                  # API endpoints
│   │       ├── search.ts
│   │       ├── export.ts
│   │       └── backup.ts
│   ├── components/
│   │   ├── editor/               # TipTap editor components
│   │   │   ├── Editor.tsx
│   │   │   ├── MenuBar.tsx
│   │   │   └── extensions/
│   │   ├── database/             # Database table components
│   │   │   ├── TableView.tsx
│   │   │   ├── SchemaBuilder.tsx
│   │   │   └── CellRenderer.tsx
│   │   ├── sidebar/              # Navigation sidebar
│   │   │   ├── Sidebar.tsx
│   │   │   ├── PageTree.tsx
│   │   │   └── WorkspaceSelector.tsx
│   │   └── ui/                   # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown.tsx
│   │       └── ...
│   ├── lib/
│   │   ├── db.server.ts          # Database connection
│   │   ├── markdown.ts           # Markdown processing
│   │   ├── search.server.ts      # FTS5 search
│   │   └── pdf.server.ts         # PDF generation
│   ├── models/                   # Business logic
│   │   ├── page.server.ts
│   │   ├── database.server.ts
│   │   ├── tag.server.ts
│   │   └── workspace.server.ts
│   ├── hooks/                    # Custom React hooks
│   │   ├── useEditor.ts
│   │   ├── useKeyboard.ts
│   │   └── useSearch.ts
│   ├── stores/                   # Zustand stores
│   │   ├── uiStore.ts
│   │   └── editorStore.ts
│   ├── utils/
│   │   ├── cn.ts                 # className utility
│   │   └── helpers.ts
│   └── root.tsx                  # Root component
├── db/
│   ├── schema.ts                 # Drizzle schema
│   ├── migrations/               # Auto-generated migrations
│   └── seed.ts                   # Seed data
├── public/
│   ├── fonts/
│   └── images/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── .env.example
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── drizzle.config.ts
├── vite.config.ts
└── README.md
```

---

## Use Cases & Functional Requirements

### Actors
- **User**: Single user interacting with the application

### Core Use Cases

#### 1. Workspace & Page Management
**UC-01: Manage Workspaces**
- Create new workspace
- Switch between workspaces
- Rename/delete workspace
- Set workspace icon

**UC-02: Page Hierarchy**
- Create page (note, database, habit tracker)
- Create sub-page (nested hierarchy)
- Move page (drag & drop)
- Delete page (with confirmation)
- Duplicate page
- Convert page type

**UC-03: Page Navigation**
- Browse page tree in sidebar
- Quick search (Cmd+K)
- Navigate breadcrumbs
- Back/forward navigation
- Recent pages list

#### 2. Content Editing
**UC-04: Markdown Editor**
- Write in markdown
- Real-time preview
- Markdown shortcuts (##, **, [], etc.)
- Inline code and code blocks
- Insert images (drag & drop, paste)
- Insert links (external and internal [[page]])
- Insert tables
- Checkbox tasks

**UC-05: Block-Level Editing**
- Drag & drop blocks
- Convert block types
- Indent/outdent
- Duplicate blocks

**UC-06: Formatting**
- Bold, italic, strikethrough
- Headings (H1-H6)
- Lists (ordered, unordered, todo)
- Quotes
- Dividers
- Callouts/alerts

#### 3. Custom Databases
**UC-07: Create Database**
- Create database page
- Define schema (columns)
- Column types:
  - Text
  - Number
  - Date
  - Checkbox
  - Select (single/multi)
  - URL
  - Email

**UC-08: Database Views**
- Table view (default)
- Add/edit/delete records
- Inline editing
- Sort by column
- Filter by values
- Search records

**UC-09: Habit Tracker**
- Special database type
- Daily checkboxes
- Monthly view
- Statistics (streak, completion %)
- Export monthly report to PDF

#### 4. Organization & Discovery
**UC-10: Tagging System**
- Create tags with colors
- Assign tags to pages
- Filter by tags
- Tag autocomplete

**UC-11: Full-Text Search**
- Search across all pages
- Search in titles and content
- Search results with highlights
- Filter by type, tag, workspace

**UC-12: Backlinks**
- View pages linking to current page
- Click to navigate
- Auto-detect [[page-name]] syntax

**UC-13: Graph View**
- Visualize page connections
- Interactive node graph
- Filter by workspace/tag
- Click node to navigate

#### 5. Import & Export
**UC-14: Export**
- Export page to PDF
- Export page to Markdown
- Export database to CSV
- Export monthly habit report
- Bulk export workspace

**UC-15: Import**
- Import Markdown files
- Import CSV to database
- Bulk import from folder structure

**UC-16: Backup & Restore**
- Create full backup (SQLite + files)
- Scheduled auto-backup
- Restore from backup
- Export all data (data portability)

#### 6. User Experience
**UC-17: Keyboard Shortcuts**
- Cmd+K: Quick search
- Cmd+N: New page
- Cmd+B: Bold
- Cmd+I: Italic
- Cmd+E: Code
- Cmd+/: Command palette
- Esc: Close dialogs

**UC-18: Themes**
- Light mode
- Dark mode
- Auto (system preference)
- Minimal color palette

**UC-19: Settings**
- Default workspace
- Auto-save interval
- Backup location
- Export preferences
- Keyboard shortcuts customization

### Non-Functional Requirements

**Performance:**
- Page load < 200ms
- Search results < 100ms
- Editor lag-free (60fps)
- Handle 10,000+ pages

**Security:**
- No external connections (100% local)
- CSRF protection
- Input sanitization
- XSS prevention

**Reliability:**
- Auto-save every 2 seconds
- Conflict-free concurrent editing
- Data integrity (SQLite ACID)
- Graceful error handling

**Usability:**
- Intuitive UI (no learning curve)
- Responsive design (desktop-first)
- Accessible (WCAG 2.1 AA)
- Keyboard-first navigation

---

## Branding & Design System

### Brand Identity

**Name:** AltBrain
**Tagline:** Your alternative brain
**Positioning:** Minimalist, local-first, privacy-focused knowledge base

**Brand Personality:**
- Minimal
- Professional
- Trustworthy
- Efficient
- Calm

### Visual Identity

**Logo Concept:**
```
Simple geometric brain outline or abstract nodes
Monochromatic or single accent color
```

**Color Palette (Minimalist):**

```
Primary (Light Mode):
- Background: #FFFFFF
- Surface: #F9FAFB (gray-50)
- Border: #E5E7EB (gray-200)
- Text Primary: #111827 (gray-900)
- Text Secondary: #6B7280 (gray-500)
- Accent: #3B82F6 (blue-500) [for links, active states]

Primary (Dark Mode):
- Background: #0A0A0A (almost black)
- Surface: #171717 (gray-900)
- Border: #262626 (gray-800)
- Text Primary: #F9FAFB (gray-50)
- Text Secondary: #9CA3AF (gray-400)
- Accent: #60A5FA (blue-400)

Semantic Colors:
- Success: #10B981 (green-500)
- Warning: #F59E0B (amber-500)
- Error: #EF4444 (red-500)
- Info: #3B82F6 (blue-500)
```

**Typography:**

```
Font Family:
- Primary: Inter (modern, clean, readable)
- Monospace: JetBrains Mono (for code)

Font Sizes:
- xs: 12px
- sm: 14px
- base: 16px (body text)
- lg: 18px
- xl: 20px
- 2xl: 24px (page titles)
- 3xl: 30px

Font Weights:
- Regular: 400 (body)
- Medium: 500 (labels)
- Semibold: 600 (headings)
- Bold: 700 (emphasis)
```

**Spacing System:**

```
Based on 4px grid:
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 64px
```

**Border Radius:**

```
- sm: 4px (buttons, inputs)
- md: 8px (cards, modals)
- lg: 12px (panels)
- full: 9999px (pills, avatars)
```

**Shadows (Minimal):**

```
Light Mode:
- sm: 0 1px 2px rgba(0, 0, 0, 0.05)
- md: 0 4px 6px rgba(0, 0, 0, 0.07)
- lg: 0 10px 15px rgba(0, 0, 0, 0.1)

Dark Mode:
- sm: 0 1px 2px rgba(0, 0, 0, 0.3)
- md: 0 4px 6px rgba(0, 0, 0, 0.4)
- lg: 0 10px 15px rgba(0, 0, 0, 0.5)
```

### UI Components Style

**Buttons:**
```
Default: transparent background, border, hover state
Primary: accent color background, white text
Ghost: no border, subtle hover
Icon: minimal, no background, hover overlay
```

**Inputs:**
```
Minimalist border, subtle focus ring
No rounded corners (sharp 4px radius)
Clean placeholder text
```

**Sidebar:**
```
Fixed left side
Minimal dividers
Icon + text navigation
Collapsible sections
Subtle hover states
```

**Editor:**
```
Full-bleed content area
Minimal toolbar (hidden by default)
Floating menu on selection
Distraction-free mode option
```

**Database Tables:**
```
Clean grid lines
Inline editing
Minimal column headers
Sortable/filterable UI
```

**Modals/Dialogs:**
```
Centered overlay
Subtle backdrop blur
Clean close button
Minimal padding
```

### Icon System

**Icon Library:** Lucide React
**Style:** Outline, 24px default, consistent stroke width
**Usage:** 
- Navigation icons
- Action buttons
- Status indicators
- File type icons

### Layout Principles

**Grid System:**
- 12-column grid
- Responsive breakpoints:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px
  - 2xl: 1536px

**Page Layout:**
```
┌─────────────────────────────────────┐
│ [Sidebar]  [Content Area]           │
│                                      │
│  Pages      Title                   │
│  > Notes    ─────────────           │
│  > Tasks    Content here...         │
│  > DBs                              │
│                                      │
│  [+ New]                            │
└─────────────────────────────────────┘

Sidebar: 280px fixed width
Content: Fluid, max-width 800px centered
```

**Whitespace:**
- Generous padding between sections
- Minimal visual clutter
- Clear content hierarchy
- Breathing room around text

### Motion & Interaction

**Animations:**
- Subtle (200-300ms)
- Easing: ease-in-out
- No excessive motion
- Respect prefers-reduced-motion

**Micro-interactions:**
- Button hover: subtle background change
- Input focus: border accent color
- Page transition: fade
- Modal open: scale + fade
- Drag & drop: visual feedback

### Accessibility

**Contrast Ratios:**
- Text: 4.5:1 minimum (WCAG AA)
- UI elements: 3:1 minimum

**Keyboard Navigation:**
- Visible focus indicators
- Tab order logical
- Skip links available
- All actions keyboard-accessible

**Screen Reader:**
- Semantic HTML
- ARIA labels where needed
- Alt text for images
- Status announcements

### Example UI States

**Empty States:**
```
Clean illustration or icon
Helpful message
Clear CTA button
Minimal design
```

**Loading States:**
```
Skeleton loaders (minimal)
Spinners only when necessary
Progressive loading
```

**Error States:**
```
Clear error message
Suggested action
Minimal red color usage
```

---

## Development Phases

### Phase 1: Foundation (Weeks 1-2)
- ✅ Project setup (React Router + TypeScript + Tailwind)
- ✅ Database schema (Drizzle + SQLite)
- ✅ Basic routing structure
- ✅ UI component library (shadcn/ui)
- ✅ Design system implementation
- ✅ Authentication/session (optional local only)

### Phase 2: Core Editing (Weeks 3-4)
- ✅ TipTap editor integration
- ✅ Markdown support
- ✅ Page CRUD operations
- ✅ Sidebar navigation
- ✅ Page hierarchy (parent-child)
- ✅ Auto-save functionality

### Phase 3: Organization (Weeks 5-6)
- ✅ Tagging system
- ✅ Full-text search (FTS5)
- ✅ Quick search (Cmd+K)
- ✅ Workspaces
- ✅ Recent pages
- ✅ Breadcrumbs

### Phase 4: Custom Databases (Weeks 7-8)
- ✅ Database page type
- ✅ Schema builder UI
- ✅ Table view with inline editing
- ✅ Column types (text, number, date, checkbox, select)
- ✅ Sorting and filtering
- ✅ Habit tracker preset

### Phase 5: Advanced Features (Weeks 9-10)
- ✅ Backlinks
- ✅ Graph view
- ✅ PDF export
- ✅ Markdown export
- ✅ CSV export for databases
- ✅ Image upload and storage

### Phase 6: Polish & Deploy (Weeks 11-12)
- ✅ Dark mode
- ✅ Keyboard shortcuts
- ✅ Settings page
- ✅ Backup/restore
- ✅ Docker configuration
- ✅ Performance optimization
- ✅ Testing (unit + e2e)
- ✅ Documentation

---

## Docker Deployment

### Dockerfile

```dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy source
COPY . .

# Build application
RUN npm run build

# Production image
FROM node:20-alpine

WORKDIR /app

# Copy built files
COPY --from=builder /app/build ./build
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/public ./public

# Install production dependencies only
RUN npm ci --production

# Create data directory
RUN mkdir -p /app/data

# Volume for persistence
VOLUME /app/data

# Environment
ENV NODE_ENV=production
ENV DATABASE_URL=file:/app/data/altbrain.db
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  altbrain:
    build: .
    container_name: altbrain
    ports:
      - "3000:3000"
    volumes:
      - altbrain-data:/app/data
      - altbrain-uploads:/app/public/uploads
    environment:
      - NODE_ENV=production
      - DATABASE_URL=file:/app/data/altbrain.db
      - PORT=3000
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3

volumes:
  altbrain-data:
    driver: local
  altbrain-uploads:
    driver: local
```

### Deployment to NAS

**Steps:**
1. Clone repository to NAS
2. Build Docker image: `docker-compose build`
3. Start container: `docker-compose up -d`
4. Access at: `http://nas-ip:3000`

**Backup Strategy:**
- Volume `altbrain-data` contains SQLite database
- Volume `altbrain-uploads` contains uploaded files
- Backup both volumes regularly
- Export database periodically

---

## Environment Variables

```bash
# .env.example

# Application
NODE_ENV=production
PORT=3000

# Database
DATABASE_URL=file:/app/data/altbrain.db

# Optional: PostgreSQL (if switching from SQLite)
# DATABASE_URL=postgresql://user:password@localhost:5432/altbrain

# Session (if implementing auth)
SESSION_SECRET=your-secret-key-here

# File Upload
MAX_FILE_SIZE=10485760  # 10MB in bytes
UPLOAD_DIR=/app/public/uploads

# Backup
BACKUP_DIR=/app/data/backups
AUTO_BACKUP_ENABLED=true
BACKUP_INTERVAL=24h

# Features
ENABLE_GRAPH_VIEW=true
ENABLE_PDF_EXPORT=true
```

---

## Testing Strategy

### Unit Tests (Vitest)
```typescript
// tests/unit/models/page.test.ts
// Test page creation, updates, deletion
// Test validation logic
// Test search functionality
```

### Integration Tests (Vitest + Testing Library)
```typescript
// tests/integration/editor.test.tsx
// Test editor with full markdown flow
// Test database table operations
// Test tag management
```

### E2E Tests (Playwright)
```typescript
// tests/e2e/user-journey.spec.ts
// Test: Create workspace → Add page → Edit content → Export
// Test: Create database → Add records → Filter/sort → Export CSV
// Test: Search across pages
// Test: Habit tracker daily input → Monthly report
```

---

## Performance Targets

- **Time to Interactive:** < 2s
- **Page Load:** < 200ms
- **Search Results:** < 100ms
- **Auto-save Latency:** < 50ms
- **Editor Typing Latency:** < 16ms (60fps)
- **Database with 1000 records:** < 500ms render

---

## Security Considerations

- **No external API calls** (100% local)
- **Input sanitization** (prevent XSS)
- **CSRF tokens** (React Router built-in)
- **SQL injection prevention** (Drizzle parameterized queries)
- **File upload validation** (type, size)
- **Content Security Policy** (CSP headers)

---

## Future Enhancements (Post-MVP)

- [ ] Mobile app (React Native / PWA)
- [ ] Browser extension (web clipper)
- [ ] Collaboration mode (optional sync)
- [ ] Plugin system
- [ ] Templates marketplace
- [ ] Spaced repetition (flashcards)
- [ ] Voice notes
- [ ] Kanban board view
- [ ] Calendar view
- [ ] API for third-party integrations
- [ ] End-to-end encryption option
- [ ] Multi-user support (optional)

---

## Success Metrics

**User Experience:**
- Daily active usage
- Average session duration
- Number of pages created
- Search usage frequency

**Technical:**
- Zero data loss
- < 1% error rate
- 99.9% uptime (local)
- Fast backup/restore (< 1 minute for 10k pages)

---

## Resources & References

**Design Inspiration:**
- Notion (functionality)
- Obsidian (markdown-first)
- Linear (minimal UI)
- Raycast (keyboard-first)

**Documentation:**
- Remix: https://reactrouter.com/docs
- Drizzle ORM: https://orm.drizzle.team/docs
- TipTap: https://tiptap.dev/docs
- shadcn/ui: https://ui.shadcn.com

**Community:**
- GitHub repository (future)
- Documentation site (future)
- User forum (future)

---

**Document Version:** 1.0
**Last Updated:** 2026-03-08
**Author:** AltBrain Development Team
