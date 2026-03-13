import { Outlet, useLoaderData } from "react-router";
import type { Route } from "./+types/layout";
import { Sidebar } from "~/components/sidebar/Sidebar";
import { getPages } from "~/models/page.server";

export async function loader({}: Route.LoaderArgs) {
  const pages = await getPages();
  return { pages };
}

export default function AppLayout() {
  const { pages } = useLoaderData<typeof loader>();
  return (
    <div className="flex h-screen">
      <Sidebar pages={pages} />
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
