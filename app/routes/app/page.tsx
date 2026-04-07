import type { Route } from "./+types/page";
import { redirect, useLoaderData, useSubmit } from "react-router";
import { deletePage, getPage, renamePage, updatePage } from "~/models/page.server";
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
import React, { useRef, useState } from "react";
import { PageEditor, type SaveStatus } from "~/components/editor/PageEditor";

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
  } else if (intent === "rename") {
    const title = (formData.get("title") as string)?.trim();
    if (title) await renamePage(params.pageId, title);
    return { ok: true };
  }
}

export default function PageRoute() {
  const { page } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [title, setTitle] = useState(page.title);
  const titleRef = useRef<HTMLInputElement>(null);
  const prevPageId = useRef(page.id);

  // Reset title when navigating to a different page
  if (prevPageId.current !== page.id) {
    prevPageId.current = page.id;
    setTitle(page.title);
  }

  function commitRename() {
    const trimmed = title.trim();
    if (trimmed && trimmed !== page.title) {
      submit({ _intent: "rename", title: trimmed }, { method: "post" });
    } else {
      setTitle(page.title);
    }
  }

  return (
    <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
      <div key={page.id} className="p-8">
        <div className="flex items-center justify-between">
          <input
            ref={titleRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={commitRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                titleRef.current?.blur();
              }
            }}
            className="text-2xl font-semibold bg-transparent border-none outline-none w-full placeholder:text-gray-300"
            placeholder="Untitled"
          />
          {saveStatus !== "idle" && (
            <span className="text-xs text-gray-400 shrink-0 mr-2">
              {saveStatus === "saving" ? "Saving..." : "Saved"}
            </span>
          )}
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

        <div className="mt-4">
          <PageEditor
            content={page.content}
            onSave={(content) =>
              submit({ _intent: "update", content }, { method: "post" })
            }
            onSaveStatusChange={setSaveStatus}
          />
        </div>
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
