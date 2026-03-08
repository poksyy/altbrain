# AltBrain - Branding & Visual Guidelines

> Minimalist design system for your alternative brain

---

## Brand Philosophy

**Less is more**
- Remove everything unnecessary
- Focus on content, not chrome
- Clean lines, ample whitespace
- Functional over decorative

**Calm Technology**
- No distractions
- Subtle interactions
- Information when needed
- Invisible when not

---

## Logo Design

### Primary Logo

```
   ___    __  __  ____            _     
  / _ \  / / / / / __ )   _____  (_)___ 
 / /_\ \/ / / / / __  |  / ___/ / / __ \
/ ___  / /_/ / / /_/ /  / /    / / / / /
/_/  |_\____/ /_____/  /_/    /_/_/ /_/ 
                                        
     Your Alternative Brain
```

### Icon Concept

**Option 1: Geometric Brain**
```
    ╭─────╮
   ╱ ○ ─ ○ ╲
  │ ╱     ╲ │
  │○───○───○│
   ╲ ╲   ╱ ╱
    ╰─○─○─╯
```

**Option 2: Abstract Nodes**
```
   ●───●
   │ × │
   ●───●
```

**Recommended:** Simple outline of brain or minimal connected nodes
- Monochromatic
- Scalable (works at 16px - 512px)
- Recognizable in profile pictures
- Works in dark/light mode

### File Formats Needed
- `logo.svg` - Primary logo
- `icon.svg` - Favicon/app icon (square)
- `wordmark.svg` - Text only
- Exports: PNG (32, 64, 128, 256, 512px)

---

## Color System

### Light Mode

```
Background Layers:
├─ Page Background:     #FFFFFF (white)
├─ Surface:             #F9FAFB (gray-50)
├─ Elevated Surface:    #F3F4F6 (gray-100)
└─ Overlay:             rgba(0, 0, 0, 0.5)

Text:
├─ Primary:             #111827 (gray-900)
├─ Secondary:           #6B7280 (gray-500)
├─ Tertiary:            #9CA3AF (gray-400)
└─ Disabled:            #D1D5DB (gray-300)

Borders:
├─ Default:             #E5E7EB (gray-200)
├─ Subtle:              #F3F4F6 (gray-100)
└─ Strong:              #D1D5DB (gray-300)

Accent:
└─ Primary:             #3B82F6 (blue-500)
   ├─ Hover:            #2563EB (blue-600)
   └─ Active:           #1D4ED8 (blue-700)
```

### Dark Mode

```
Background Layers:
├─ Page Background:     #0A0A0A (near black)
├─ Surface:             #171717 (gray-900)
├─ Elevated Surface:    #262626 (gray-800)
└─ Overlay:             rgba(0, 0, 0, 0.7)

Text:
├─ Primary:             #F9FAFB (gray-50)
├─ Secondary:           #9CA3AF (gray-400)
├─ Tertiary:            #6B7280 (gray-500)
└─ Disabled:            #4B5563 (gray-600)

Borders:
├─ Default:             #262626 (gray-800)
├─ Subtle:              #1F1F1F (gray-850)
└─ Strong:              #404040 (gray-700)

Accent:
└─ Primary:             #60A5FA (blue-400)
   ├─ Hover:            #3B82F6 (blue-500)
   └─ Active:           #2563EB (blue-600)
```

### Semantic Colors

**Success** (green)
- Light: #10B981
- Dark: #34D399

**Warning** (amber)
- Light: #F59E0B
- Dark: #FBBF24

**Error** (red)
- Light: #EF4444
- Dark: #F87171

**Info** (blue)
- Light: #3B82F6
- Dark: #60A5FA

---

## Typography

### Font Stack

```css
/* Primary (UI & Content) */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 
             'Segoe UI', 'Roboto', sans-serif;

/* Monospace (Code) */
font-family: 'JetBrains Mono', 'Fira Code', 
             'Courier New', monospace;
```

### Type Scale

```
Display:    30px / 36px (line-height) - Page titles
Heading 1:  24px / 32px - Section titles
Heading 2:  20px / 28px - Subsections
Heading 3:  18px / 28px - Card titles
Body:       16px / 24px - Default text
Small:      14px / 20px - Secondary text
Tiny:       12px / 16px - Labels, metadata
```

### Font Weights

```
Regular:    400 - Body text
Medium:     500 - Button labels, table headers
Semibold:   600 - Headings, emphasis
Bold:       700 - Strong emphasis (rare)
```

### Text Styles

```css
/* Page Title */
.page-title {
  font-size: 30px;
  font-weight: 600;
  line-height: 36px;
  letter-spacing: -0.02em;
}

/* Body Text */
.body {
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
}

/* Code Inline */
.code-inline {
  font-family: 'JetBrains Mono';
  font-size: 14px;
  background: rgba(0, 0, 0, 0.05);
  padding: 2px 6px;
  border-radius: 4px;
}
```

---

## Spacing & Layout

### Spacing Scale (4px base)

```
xxs:  4px   - Icon padding
xs:   8px   - Small gaps
sm:   12px  - Component padding
md:   16px  - Standard gap
lg:   24px  - Section spacing
xl:   32px  - Large sections
2xl:  48px  - Page margins
3xl:  64px  - Major divisions
```

### Component Spacing

```
Button padding:         12px 16px
Input padding:          10px 12px
Card padding:           16px
Modal padding:          24px
Sidebar item padding:   8px 12px
Table cell padding:     12px 16px
```

### Layout Grid

```
Desktop (≥1024px):
- Sidebar:      280px fixed
- Content:      max-width 800px, centered
- Gutter:       48px

Tablet (768px - 1023px):
- Sidebar:      240px fixed
- Content:      fluid

Mobile (<768px):
- Sidebar:      drawer/overlay
- Content:      full-width with 16px padding
```

---

## UI Components

### Buttons

**Primary Button**
```css
background: #3B82F6;
color: #FFFFFF;
padding: 10px 16px;
border-radius: 6px;
font-weight: 500;
font-size: 14px;

hover:
  background: #2563EB;

active:
  background: #1D4ED8;
```

**Secondary Button**
```css
background: transparent;
color: #111827;
border: 1px solid #E5E7EB;
padding: 10px 16px;
border-radius: 6px;

hover:
  background: #F9FAFB;
```

**Ghost Button**
```css
background: transparent;
color: #6B7280;
padding: 10px 16px;

hover:
  background: #F9FAFB;
```

**Icon Button**
```css
width: 36px;
height: 36px;
border-radius: 6px;
display: flex;
align-items: center;
justify-content: center;

hover:
  background: #F9FAFB;
```

### Inputs

**Text Input**
```css
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 6px;
padding: 10px 12px;
font-size: 14px;

focus:
  border-color: #3B82F6;
  outline: 2px solid rgba(59, 130, 246, 0.1);
  outline-offset: 0;
```

**Textarea**
```css
/* Same as text input but */
min-height: 80px;
resize: vertical;
```

**Checkbox**
```css
width: 16px;
height: 16px;
border: 1.5px solid #D1D5DB;
border-radius: 3px;

checked:
  background: #3B82F6;
  border-color: #3B82F6;
```

### Cards

**Default Card**
```css
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 8px;
padding: 16px;
```

**Elevated Card**
```css
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 8px;
padding: 16px;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
```

**Interactive Card**
```css
/* Default card + */
cursor: pointer;
transition: all 150ms ease;

hover:
  border-color: #3B82F6;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
```

### Modals/Dialogs

```css
/* Backdrop */
background: rgba(0, 0, 0, 0.5);
backdrop-filter: blur(4px);

/* Dialog Container */
background: #FFFFFF;
border-radius: 12px;
padding: 24px;
max-width: 500px;
box-shadow: 0 20px 25px rgba(0, 0, 0, 0.15);

/* Header */
font-size: 18px;
font-weight: 600;
margin-bottom: 16px;

/* Close Button */
position: absolute;
top: 16px;
right: 16px;
```

### Dropdowns

```css
/* Menu Container */
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 8px;
padding: 4px;
box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
min-width: 200px;

/* Menu Item */
padding: 8px 12px;
border-radius: 4px;
font-size: 14px;

hover:
  background: #F9FAFB;
```

### Tables

```css
/* Table */
width: 100%;
border-collapse: collapse;

/* Header */
th {
  background: #F9FAFB;
  border-bottom: 1px solid #E5E7EB;
  padding: 12px 16px;
  text-align: left;
  font-weight: 500;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #6B7280;
}

/* Cell */
td {
  border-bottom: 1px solid #F3F4F6;
  padding: 12px 16px;
  font-size: 14px;
}

/* Row Hover */
tr:hover {
  background: #F9FAFB;
}
```

### Sidebar

```css
/* Container */
width: 280px;
background: #FFFFFF;
border-right: 1px solid #E5E7EB;
height: 100vh;
overflow-y: auto;

/* Section Header */
padding: 8px 16px;
font-size: 12px;
font-weight: 600;
color: #6B7280;
text-transform: uppercase;
letter-spacing: 0.05em;

/* Navigation Item */
padding: 8px 12px;
border-radius: 6px;
margin: 2px 8px;
display: flex;
align-items: center;
gap: 8px;
font-size: 14px;

hover:
  background: #F9FAFB;

active:
  background: #EFF6FF;
  color: #3B82F6;
  font-weight: 500;
```

### Tags/Badges

```css
/* Default Tag */
background: #F3F4F6;
color: #374151;
padding: 4px 10px;
border-radius: 12px;
font-size: 12px;
font-weight: 500;

/* Colored Tag */
background: rgba(59, 130, 246, 0.1);
color: #3B82F6;
/* Same for other colors */
```

### Toast Notifications

```css
/* Container */
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 8px;
padding: 16px;
box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
min-width: 300px;

/* Success */
border-left: 3px solid #10B981;

/* Error */
border-left: 3px solid #EF4444;

/* Warning */
border-left: 3px solid #F59E0B;
```

---

## Iconography

### Icon System

**Library:** Lucide React
**Size:** 20px default (16px for small, 24px for large)
**Stroke Width:** 2px
**Color:** Inherit from text color

### Common Icons

```
Navigation:
- Home: home
- Search: search
- Settings: settings
- Menu: menu

Content:
- Plus: plus
- Edit: edit-3
- Delete: trash-2
- Copy: copy
- Move: move

Files:
- Document: file-text
- Image: image
- Download: download
- Upload: upload

States:
- Check: check
- Close: x
- Alert: alert-circle
- Info: info
```

---

## Animation & Motion

### Principles

- **Purposeful:** Only animate when it aids understanding
- **Subtle:** Quick, understated movements
- **Consistent:** Same timing and easing everywhere
- **Optional:** Respect `prefers-reduced-motion`

### Timing

```
Fast:       150ms  - Hover states, tooltips
Standard:   250ms  - Modal open/close, dropdowns
Slow:       400ms  - Page transitions
```

### Easing

```
Default:    cubic-bezier(0.4, 0.0, 0.2, 1)  /* ease-in-out */
Enter:      cubic-bezier(0.0, 0.0, 0.2, 1)  /* ease-out */
Exit:       cubic-bezier(0.4, 0.0, 1, 1)    /* ease-in */
```

### Common Animations

**Fade In**
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
animation: fadeIn 250ms ease-out;
```

**Slide Up**
```css
@keyframes slideUp {
  from { 
    opacity: 0;
    transform: translateY(8px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}
animation: slideUp 250ms ease-out;
```

**Scale In**
```css
@keyframes scaleIn {
  from { 
    opacity: 0;
    transform: scale(0.95);
  }
  to { 
    opacity: 1;
    transform: scale(1);
  }
}
animation: scaleIn 200ms ease-out;
```

---

## Dark Mode

### Toggle Behavior

- System preference by default
- User can override (light/dark/auto)
- Smooth transition between modes (200ms)
- Remember preference in localStorage

### Transition

```css
* {
  transition: background-color 200ms ease,
              border-color 200ms ease,
              color 200ms ease;
}
```

---

## Responsive Design

### Breakpoints

```
sm:   640px   - Large mobile
md:   768px   - Tablet
lg:   1024px  - Desktop
xl:   1280px  - Large desktop
2xl:  1536px  - Extra large
```

### Mobile Adaptations

**Sidebar:**
- Hidden by default
- Hamburger menu to toggle
- Overlay when open
- Swipe to close

**Typography:**
- Slightly smaller (14px base)
- Tighter line-height

**Spacing:**
- Reduced padding/margins
- Touch-friendly targets (44px min)

**Tables:**
- Horizontal scroll
- Or stack columns vertically

---

## Accessibility

### Focus Indicators

```css
/* Keyboard focus */
:focus-visible {
  outline: 2px solid #3B82F6;
  outline-offset: 2px;
}

/* Remove focus for mouse users */
:focus:not(:focus-visible) {
  outline: none;
}
```

### Color Contrast

All text meets WCAG AA:
- Normal text: 4.5:1
- Large text: 3:1
- UI components: 3:1

### Screen Reader

- Semantic HTML (`<nav>`, `<main>`, `<article>`)
- ARIA labels where needed
- Skip links to main content
- Alt text for images
- Form labels always visible

---

## Example Screens

### Dashboard

```
┌───────────────────────────────────────────────────────┐
│ [≡] AltBrain                          [@] [⚙] [🌙]   │
├─────────────┬─────────────────────────────────────────┤
│             │                                         │
│  Workspaces │  Recent Pages                          │
│  ─────────  │  ─────────────────                     │
│  📁 Personal│  • Meeting Notes - 2h ago              │
│  📁 Work    │  • Project Ideas - 3h ago              │
│             │  • Daily Journal - Yesterday           │
│  Pages      │                                         │
│  ──────     │  Quick Actions                         │
│  📄 Notes   │  ─────────────────                     │
│  ✓ Tasks    │  [+ New Page]  [🔍 Search]  [📊 DB]  │
│  📊 Habits  │                                         │
│             │                                         │
│  Tags       │                                         │
│  ────       │                                         │
│  #ideas     │                                         │
│  #work      │                                         │
│             │                                         │
│  [+ New]    │                                         │
│             │                                         │
└─────────────┴─────────────────────────────────────────┘
```

### Editor

```
┌───────────────────────────────────────────────────────┐
│ [≡] AltBrain                          [@] [⚙] [🌙]   │
├─────────────┬─────────────────────────────────────────┤
│             │  Home > Notes > Meeting Notes           │
│  [Pages]    │  ──────────────────────────────────     │
│             │                                         │
│  📁 Work    │  Meeting Notes                          │
│    📄 Notes │  ═════════════                          │
│    ✓ Tasks  │                                         │
│             │  ## Action Items                        │
│             │                                         │
│             │  - [ ] Review Q3 results                │
│             │  - [x] Send follow-up email             │
│             │  - [ ] Schedule next meeting            │
│             │                                         │
│             │  ## Notes                               │
│             │                                         │
│             │  The team discussed...                  │
│             │                                         │
│             │                                         │
│             │                                         │
│             │  ────────────────────────────────       │
│             │  Tags: #meeting #work                   │
│             │  Last edited: 2 hours ago               │
└─────────────┴─────────────────────────────────────────┘
```

### Database View

```
┌───────────────────────────────────────────────────────┐
│ [≡] Habit Tracker                     [@] [⚙] [🌙]   │
├─────────────┬─────────────────────────────────────────┤
│             │  [+ Add Column] [⋮] [Export]            │
│  [Pages]    │  ──────────────────────────────────     │
│             │                                         │
│  📊 Habits  │ Date     │ Exercise │ Read │ Meditate  │
│             │ ────────┼──────────┼──────┼───────────│
│             │ Mar 8   │    ☑     │  ☑   │     ☑     │
│             │ Mar 7   │    ☑     │  ☐   │     ☑     │
│             │ Mar 6   │    ☐     │  ☑   │     ☑     │
│             │ Mar 5   │    ☑     │  ☑   │     ☐     │
│             │                                         │
│             │  [+ Add Record]                         │
│             │                                         │
│             │  Stats This Month:                      │
│             │  Exercise: 75% (21/28)                  │
│             │  Read: 85% (24/28)                      │
│             │  Meditate: 90% (25/28)                  │
│             │                                         │
│             │  [📄 Generate PDF Report]              │
└─────────────┴─────────────────────────────────────────┘
```

---

## File Naming Conventions

### Components

```
PascalCase for React components:
- Button.tsx
- Sidebar.tsx
- PageEditor.tsx
- DatabaseTable.tsx
```

### Utilities

```
camelCase for utilities:
- formatDate.ts
- cn.ts (className utility)
- api.ts
```

### Routes

```
kebab-case for routes:
- workspace.$id.tsx
- page.$id.tsx
- settings.tsx
```

### Assets

```
kebab-case for assets:
- logo-light.svg
- icon-dark.png
- font-inter.woff2
```

---

## Code Style Guide

### Component Structure

```tsx
// 1. Imports
import { useState } from 'react';
import { Button } from '~/components/ui/button';

// 2. Types
interface PageEditorProps {
  pageId: string;
  initialContent?: string;
}

// 3. Component
export function PageEditor({ pageId, initialContent = '' }: PageEditorProps) {
  // 3a. Hooks
  const [content, setContent] = useState(initialContent);

  // 3b. Handlers
  const handleSave = () => {
    // ...
  };

  // 3c. Render
  return (
    <div className="editor">
      {/* ... */}
    </div>
  );
}
```

### Tailwind Classes

```tsx
// Use cn() utility for conditional classes
import { cn } from '~/lib/utils';

<button
  className={cn(
    "px-4 py-2 rounded-md",
    isActive && "bg-blue-500 text-white",
    !isActive && "bg-gray-100 text-gray-900"
  )}
>
  Click me
</button>
```

---

**Document Version:** 1.0  
**Last Updated:** 2026-03-08  
**Maintained by:** AltBrain Design Team
