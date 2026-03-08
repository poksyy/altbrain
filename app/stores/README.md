# Stores (Zustand)

This directory contains global state stores using Zustand.

## Purpose

Zustand stores provide global state shared between components without needing Context API.

## Example stores to implement

- `useWorkspaceStore.ts` - Active workspace state
- `useEditorStore.ts` - Editor state (TipTap)
- `useCommandPaletteStore.ts` - Command palette state
- `useSidebarStore.ts` - Sidebar state (collapsed/expanded)
- `useThemeStore.ts` - Theme preferences (dark/light)

## Conventions

- Name stores with `use` prefix (e.g., `useWorkspaceStore`)
- Use TypeScript for state and action types
- Separate state, actions, and selectors
- Use immer for immutable state when needed
- Consider persistence with `persist` middleware

## Basic example

```typescript
import { create } from 'zustand';

interface WorkspaceState {
  currentWorkspaceId: string | null;
  setCurrentWorkspaceId: (id: string) => void;
}

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  currentWorkspaceId: null,
  setCurrentWorkspaceId: (id) => set({ currentWorkspaceId: id }),
}));
```
