import type { Route } from "./+types/page";
import { Form, redirect, useLoaderData, useSubmit } from "react-router";
import { deletePage, getPage, updatePage } from "~/models/page.server";
import { MoreHorizontal, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "~/components/ui/dialog";
import React, { useState } from "react";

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
  const submit = useSubmit();
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
      <div key={page.id} className="p-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{page.title}</h1>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors duration-150">
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                variant="destructive"
                onSelect={() => setConfirmOpen(true)}
              >
                <Trash2 />
                Delete page
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Form method="post" className="mt-4">
          <input type="hidden" name="_intent" value="update" />
          <textarea
            name="content"
            defaultValue={page.content}
            className="w-full h-96 rounded border p-2 font-mono text-sm"
          />
          <button
            type="submit"
            className="mt-2 rounded bg-amber-500 px-4 py-2 text-white hover:bg-amber-600 transition-colors duration-150"
          >
            Save
          </button>
        </Form>
      </div>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete page?</DialogTitle>
          <DialogDescription>
            This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <button
            onClick={() => setConfirmOpen(false)}
            className="rounded px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 transition-colors duration-150"
          >
            Cancel
          </button>
          <button
            onClick={() => submit({ _intent: "delete" }, { method: "post" })}
            className="rounded bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600 transition-colors duration-150"
          >
            Delete
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
