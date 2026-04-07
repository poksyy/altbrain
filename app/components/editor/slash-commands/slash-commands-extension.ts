import { Extension } from "@tiptap/core";
import Suggestion, { type SuggestionOptions } from "@tiptap/suggestion";

export const SlashCommands = Extension.create<{
  suggestion: Partial<SuggestionOptions>;
}>({
  name: "slashCommands",

  addOptions() {
    return {
      suggestion: {},
    };
  },

  addProseMirrorPlugins() {
    return [
      Suggestion({
        editor: this.editor,
        char: "/",
        ...this.options.suggestion,
      }),
    ];
  },
});
