import { Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { TaskItemNodeView } from "../components/TaskItemNodeView";

export const TaskItemNode = Node.create({
  name: "taskItem",
  content: "inline*",
  group: "block",
  marks: "_",
  addAttributes() {
    return { done: { default: false } };
  },
  renderHTML({ HTMLAttributes }) {
    console.log("renderHTML called with:", HTMLAttributes);
    return [
      "li",
      { "data-task-item": "true", ...HTMLAttributes },
      [
        "input",
        {
          name: "task-item-checkbox",
          type: "checkbox",
          checked: HTMLAttributes.done,
        },
      ],
      ["span", { class: "task-text" }, 0],
    ];
  },
  parseHTML() {
    return [
      {
        tag: "li[data-task-item]",
        getAttrs(dom: HTMLElement) {
          const checkbox = dom.querySelector(
            "input[type=checkbox]"
          ) as HTMLInputElement | null;
          return { done: checkbox?.checked ?? false };
        },
      },
    ];
  },
  addNodeView() {
    console.log("addNodeView called for taskItem");
    return ReactNodeViewRenderer(TaskItemNodeView);
  },
});
