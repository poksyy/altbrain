# Utilities

This directory contains utility functions and general helpers for the application.

## Purpose

Utilities are pure, reusable functions that do not depend on React or the framework.

## Example utilities to implement

- `date.ts` - Date formatting and manipulation
- `string.ts` - String manipulation (slugify, truncate, etc.)
- `validation.ts` - Custom validators with Zod
- `file.ts` - File handling and uploads
- `export.ts` - Export functions (JSON, Markdown, etc.)
- `markdown.ts` - Markdown parsing and transformation
- `search.ts` - Search and filtering algorithms

## Conventions

- Pure functions when possible
- Use TypeScript with explicit types
- One function per named export
- Include unit tests
- Document complex parameters and returns

## Example

```typescript
/**
 * Convert text to URL-friendly slug format
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
```
