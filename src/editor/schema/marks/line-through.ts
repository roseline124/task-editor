import type { MarkSpec } from "prosemirror-model";

export const lineThrough: MarkSpec = {
  type: "line-through",
  name: "line-through",
  parseDOM: [{ tag: "s" }],
  toDOM() {
    return ["s", 0];
  },
  inclusive: false,
};
