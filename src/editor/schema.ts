import { Schema } from "prosemirror-model";
import { schema as basicSchema } from "prosemirror-schema-basic";

// 기존 nodes 복사해서 수정
const nodes = basicSchema.spec.nodes
  .update("paragraph", {
    ...basicSchema.spec.nodes.get("paragraph"),
  })
  .addBefore("paragraph", "task_item", {
    group: "block",
    content: "inline*",
    defining: true,
    attrs: {
      done: { default: false },
    },
    parseDOM: [
      {
        tag: "li[data-task-item]",
        getAttrs(dom: HTMLElement) {
          return { done: dom.getAttribute("data-task-done") === "true" };
        },
      },
    ],
    toDOM(node) {
      return [
        "li",
        {
          "data-task-item": "true",
          "data-task-done": node.attrs.done,
        },
        0,
      ];
    },
  });

export const editorSchema = new Schema({
  nodes,
  marks: basicSchema.spec.marks,
});
