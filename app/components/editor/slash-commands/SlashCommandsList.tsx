import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
  useCallback,
} from "react";
import type { SlashCommand } from "./commands";

interface SlashCommandsListProps {
  items: SlashCommand[];
  command: (item: SlashCommand) => void;
  clientRect: (() => DOMRect | null) | null;
}

export interface SlashCommandsListHandle {
  onKeyDown: (props: { event: KeyboardEvent }) => boolean;
}

export const SlashCommandsList = forwardRef<
  SlashCommandsListHandle,
  SlashCommandsListProps
>(({ items, command, clientRect }, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [position, setPosition] = useState<{ top: number; left: number }>({
    top: 0,
    left: 0,
  });

  useEffect(() => {
    setSelectedIndex(0);
  }, [items]);

  useEffect(() => {
    if (!clientRect) return;
    const rect = clientRect();
    if (!rect) return;

    const menuHeight = Math.min(320, items.length * 44 + 8)
    const spaceBelow = window.innerHeight - rect.bottom;
    const fitsBelow = spaceBelow >= menuHeight + 8;


    setPosition({
      top: fitsBelow ? rect.bottom + 4 : rect.top -menuHeight - 4,
      left: rect.left,
    });
  }, [clientRect, items.length]);

  const selectItem = useCallback(
    (index: number) => {
      const item = items[index];
      if (item) command(item);
    },
    [items, command],
  );

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      if (event.key === "ArrowUp") {
        setSelectedIndex((prev) => (prev + items.length - 1) % items.length);
        return true;
      }

      if (event.key === "ArrowDown") {
        setSelectedIndex((prev) => (prev + 1) % items.length);
        return true;
      }

      if (event.key === "Enter") {
        selectItem(selectedIndex);
        return true;
      }

      return false;
    },
  }));

  if (items.length === 0) return null;

  return (
    <div
      className="fixed z-50 w-64 overflow-y-auto rounded-lg border bg-popover p-1 shadow-md"
      style={{
        top: position.top,
        left: position.left,
        maxHeight: "min(320px, calc(100vh - 64px))",
      }}
    >
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <button
            key={item.title}
            onClick={() => selectItem(index)}
            className={`flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-left text-sm transition-colors ${
              index === selectedIndex
                ? "bg-amber-50 text-amber-900"
                : "text-foreground hover:bg-muted"
            }`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded border ${
                index === selectedIndex
                  ? "border-amber-200 bg-amber-100 text-amber-600"
                  : "border-border bg-muted text-muted-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-medium">{item.title}</p>
              <p
                className={`truncate text-xs ${
                  index === selectedIndex
                    ? "text-amber-600"
                    : "text-muted-foreground"
                }`}
              >
                {item.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
});

SlashCommandsList.displayName = "SlashCommandsList";
