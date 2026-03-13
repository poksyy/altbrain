import { desc } from "drizzle-orm";
import { eq } from "drizzle-orm";
import { db } from "~/db/client.server";
import { pages } from "~/db/schema";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

export async function createPage(title: string) {
  const id = randomUUID();
  const filepath = `notes/${id}.md`;
  const fullPath = path.join(process.cwd(), "app", filepath);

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

  const fullPath = path.join(process.cwd(), "app", page.filepath);
  const content = await fs.readFile(fullPath, "utf-8");
  return { ...page, content };
}

export async function getPages() {
  return db.select().from(pages).orderBy(desc(pages.updatedAt));
}

export async function updatePage(id: string, content: string) {
  const page = await db.select().from(pages).where(eq(pages.id, id)).get();
  if (!page) throw new Error("Page not found");

  const fullPath = path.join(process.cwd(), "app", page.filepath);
  await fs.writeFile(fullPath, content);

  await db.update(pages).set({ updatedAt: new Date() }).where(eq(pages.id, id));
}

export async function deletePage(id: string) {
  const page = await db.select().from(pages).where(eq(pages.id, id)).get();
  if (!page) throw new Error("Page not found");

  const fullPath = path.join(process.cwd(), "app", page.filepath);
  await fs.unlink(fullPath);
  await db.delete(pages).where(eq(pages.id, id));
}
