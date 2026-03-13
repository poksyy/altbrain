import { redirect } from "react-router";
import { createPage } from "~/models/page.server";

export async function action() {
  const page = await createPage("Untitled Page");
  return redirect(`/app/page/${page.id}`);
}

export default function AppIndex() {
  return (
    <div className="flex h-full items-center justify-center text-gray-500">
      <p className="text-sm">Select a page or create a new one</p>
    </div>
  );
}
