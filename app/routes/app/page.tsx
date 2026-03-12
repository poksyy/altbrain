import type { Route } from "./+types/page";
import { db } from "~/db/client.server";
import { eq } from "drizzle-orm";
import { pages } from "~/db/schema";
import { useLoaderData } from "react-router";

export async function loader({ params }: Route.LoaderArgs) {
  const page = await db
    .select()
    .from(pages)
    .where(eq(pages.id, params.pageId))
    .get();
  if (!page) throw new Response("Not found", { status: 404 });
  return { page };
}

export default function PageRoute() {
  const { page } = useLoaderData<typeof loader>();
  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold">{page.title}</h1>
    </div>
  );
}
