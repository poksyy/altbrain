import { desc, eq } from "drizzle-orm";
import { db } from "~/db/client.server";
import { pages } from "~/db/schema";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const notesPath = (filepath: string) => path.join(process.cwd(), filepath);

export async function createPage(title: string) {
  const id = randomUUID();
  const filepath = `notes/${id}.md`;
  const fullPath = notesPath(filepath);

  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, `# ${title}\n`);

  const [page] = await db
    .insert(pages)
    .values({ id, title, filepath })
    .returning();
  return page;
}

export async function getPage(id: string) {
  const page = await db.select().from(pages).where(eq(pages.id, id)).get();
  if (!page) return null;

  const content = await fs.readFile(notesPath(page.filepath), "utf-8");
  return { ...page, content };
}

export async function getPages() {
  return db.select().from(pages).orderBy(desc(pages.updatedAt));
}

export async function updatePage(id: string, content: string) {
  const page = await db.select().from(pages).where(eq(pages.id, id)).get();
  if (!page) throw new Error("Page not found");

  await fs.writeFile(notesPath(page.filepath), content);

  // Sync first H1 in markdown → page title in DB
  const h1Match = content.match(/^#\s+(.+)$/m);
  const updates: Record<string, unknown> = { updatedAt: new Date() };
  if (h1Match) updates.title = h1Match[1].trim();

  await db.update(pages).set(updates).where(eq(pages.id, id));
}

export async function renamePage(id: string, title: string) {
  await db
    .update(pages)
    .set({ title, updatedAt: new Date() })
    .where(eq(pages.id, id));
}

export async function deletePage(id: string) {
  const page = await db.select().from(pages).where(eq(pages.id, id)).get();
  if (!page) throw new Error("Page not found");

  await fs.unlink(notesPath(page.filepath));
  await db.delete(pages).where(eq(pages.id, id));
}
