import { ReactRenderer } from "@tiptap/react";
import type { SuggestionOptions, SuggestionKeyDownProps } from "@tiptap/suggestion";
import {
  SlashCommandsList,
  type SlashCommandsListHandle,
} from "./SlashCommandsList";
import { slashCommands, type SlashCommand } from "./commands";

export const suggestion: Partial<SuggestionOptions<SlashCommand>> = {
  items: ({ query }) => {
    return slashCommands.filter((cmd) =>
      cmd.title.toLowerCase().includes(query.toLowerCase()),
    );
  },

  render: () => {
    let component: ReactRenderer<SlashCommandsListHandle>;
    let container: HTMLDivElement;

    return {
      onStart: (props) => {
        container = document.createElement("div");
        document.body.appendChild(container);

        component = new ReactRenderer(SlashCommandsList, {
          props: {
            items: props.items,
            command: (item: SlashCommand) => {
              item.command(props.editor, props.range);
            },
            clientRect: props.clientRect,
          },
          editor: props.editor,
        });

        container.appendChild(component.element);
      },

      onUpdate: (props) => {
        component.updateProps({
          items: props.items,
          command: (item: SlashCommand) => {
            item.command(props.editor, props.range);
          },
          clientRect: props.clientRect,
        });
      },

      onKeyDown: (props: SuggestionKeyDownProps) => {
        if (props.event.key === "Escape") {
          container?.remove();
          component?.destroy();
          return true;
        }

        return component?.ref?.onKeyDown(props) ?? false;
      },

      onExit: () => {
        container?.remove();
        component?.destroy();
      },
    };
  },
};
