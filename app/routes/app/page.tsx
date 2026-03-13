import type { Route } from "./+types/page";
import { Form, redirect, useLoaderData } from "react-router";
import { deletePage, getPage, updatePage } from "~/models/page.server";

export async function loader({ params }: Route.LoaderArgs) {
  const page = await getPage(params.pageId);
  if (!page) throw new Response("Not found", { status: 404 });
  return { page };
}

export async function action({ request, params }: Route.ActionArgs) {
  const formData = await request.formData();
  const intent = formData.get("_intent");

  if (intent === "delete") {
    await deletePage(params.pageId);
    return redirect("/app");
  } else if (intent === "update") {
    await updatePage(params.pageId, (formData.get("content") as string) ?? "");
    return redirect(`/app/page/${params.pageId}`);
  }
}

export default function PageRoute() {
  const { page } = useLoaderData<typeof loader>();
  return (
    <div key={page.id} className="p-8">
      <h1 className="text-2xl font-semibold">{page.title}</h1>

      <Form method="post" className="mt-4">
        <input type="hidden" name="_intent" value="update" />
        <textarea
          name="content"
          defaultValue={page.content}
          className="w-full h-96 rounded border p-2 font-mono text-sm"
        />
        <button
          type="submit"
          className="mt-2 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          Save
        </button>
      </Form>

      <Form method="post" className="mt-8">
        <input type="hidden" name="_intent" value="delete" />
        <button className="text-sm text-red-500 hover:text-red-700">
          Delete page
        </button>
      </Form>
    </div>
  );
}
