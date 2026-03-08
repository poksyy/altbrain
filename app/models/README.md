# Models

This directory contains business logic and domain models for the application.

## Purpose

Models encapsulate business logic and domain rules, separating them from UI components and routes.

## Example models to implement

- `workspace.server.ts` - Workspace logic (create, update, delete)
- `page.server.ts` - Page logic (CRUD, hierarchy)
- `database.server.ts` - Custom database logic
- `tag.server.ts` - Tag management
- `search.server.ts` - Search engine
- `export.server.ts` - Data export

## Conventions

- Use `.server.ts` suffix for server-only code
- Export pure functions when possible
- Use Zod for data validation
- Include robust error handling
- Document public functions
