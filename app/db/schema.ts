import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const workspaces = sqliteTable('workspaces', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  icon: text('icon'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

export const pages = sqliteTable('pages', {
  id: text('id').primaryKey(),
  workspaceId: text('workspace_id').references(() => workspaces.id, { onDelete: 'cascade' }),
  parentId: text('parent_id'),
  title: text('title').notNull(),
  filepath: text('filepath').notNull(), // relative path to .md file, e.g. "notes/page-id.md"
  type: text('type', { enum: ['note', 'database', 'habit', 'todo'] }).notNull().default('note'),
  metadata: text('metadata', { mode: 'json' }).$type<Record<string, any>>(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

export const databases = sqliteTable('databases', {
  id: text('id').primaryKey(),
  pageId: text('page_id').references(() => pages.id, { onDelete: 'cascade' }),
  schema: text('schema', { mode: 'json' }).$type<{
    columns: Array<{
      id: string;
      name: string;
      type: 'text' | 'number' | 'date' | 'checkbox' | 'select';
      options?: string[];
    }>;
  }>().notNull(),
});

export const databaseRecords = sqliteTable('database_records', {
  id: text('id').primaryKey(),
  databaseId: text('database_id').references(() => databases.id, { onDelete: 'cascade' }),
  data: text('data', { mode: 'json' }).$type<Record<string, any>>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

export const tags = sqliteTable('tags', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  color: text('color'),
});

export const pageTags = sqliteTable('page_tags', {
  pageId: text('page_id').references(() => pages.id, { onDelete: 'cascade' }),
  tagId: text('tag_id').references(() => tags.id, { onDelete: 'cascade' }),
});

export const attachments = sqliteTable('attachments', {
  id: text('id').primaryKey(),
  pageId: text('page_id').references(() => pages.id, { onDelete: 'cascade' }),
  filename: text('filename').notNull(),
  filepath: text('filepath').notNull(),
  mimeType: text('mime_type').notNull(),
  size: integer('size').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});