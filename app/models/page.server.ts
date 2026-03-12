import { desc } from "drizzle-orm";
import { db } from "~/db/client.server";
import { pages } from "~/db/schema";

export async function getPages() {
  return db.select().from(pages).orderBy(desc(pages.updatedAt));
}
