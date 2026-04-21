"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Markdown } from "tiptap-markdown";
import {
  Table,
  TableRow,
  TableHeader,
  TableCell,
} from "@tiptap/extension-table";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Placeholder from "@tiptap/extension-placeholder";
import { useEffect, useRef } from "react";
import { EditorToolbar } from "./EditorToolbar";
import { SlashCommands } from "./slash-commands/slash-commands-extension";
import { suggestion } from "./slash-commands/suggestion";

export type SaveStatus = "idle" | "saving" | "saved";

interface PageEditorProps {
  content: string;
  onSave: (content: string) => void;
  onSaveStatusChange?: (status: SaveStatus) => void;
}

export function PageEditor({ content, onSave, onSaveStatusChange }: PageEditorProps) {
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const savedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Markdown,
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      TaskList,
      TaskItem.configure({ nested: true }),
      SlashCommands.configure({ suggestion }),
      Placeholder.configure({
        placeholder: "Type / for commands...",
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class: "prose max-w-none focus:outline-none min-h-[200px]",
      },
    },
    onUpdate({ editor }) {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      if (savedTimer.current) clearTimeout(savedTimer.current);
      onSaveStatusChange?.("saving");
      saveTimer.current = setTimeout(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onSave((editor.storage as any).markdown.getMarkdown());
        onSaveStatusChange?.("saved");
        savedTimer.current = setTimeout(() => onSaveStatusChange?.("idle"), 2000);
      }, 1000);
    },
  });

  useEffect(() => {
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      if (savedTimer.current) clearTimeout(savedTimer.current);
    };
  }, []);

  return (
    <div className="rounded border p-4">
      <EditorToolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
