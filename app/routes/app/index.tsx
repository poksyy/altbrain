import { redirect } from "react-router";
import { createPage } from "~/models/page.server";
import { HeroTypewriter } from "~/components/branding/HeroTypewriter";

export async function action() {
  const page = await createPage("Untitled Page");
  return redirect(`/app/page/${page.id}`);
}

export default function AppIndex() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="text-5xl font-semibold leading-none" style={{ letterSpacing: "-0.04em" }}>
        <HeroTypewriter />
      </div>
      <p className="text-sm text-gray-400">Select a page or create a new one</p>
    </div>
  );
}
