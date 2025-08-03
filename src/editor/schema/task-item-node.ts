import type { NodeSpec } from "prosemirror-model";

export const taskItemNodeSpec: NodeSpec = {
  group: "block",
  content: "inline*",
  defining: true,
  attrs: { done: { default: false } },
  marks: "_", // wildcard
  toDOM() {
    return [
      "li",
      { "data-task-item": "true" },
      [
        "input",
        {
          name: "task-item-checkbox",
          type: "checkbox",
          contentEditable: "false", // 에디터가 이 요소를 편집 대상이 아닌 걸로 인식하게 하기 위함
        },
      ],
      ["span", { class: "task-text" }, 0], // 아무 내용도 없는 경우 width 0이라 커서가 안보이므로 class 추가하여 최소 width 보장
    ];
  },
  parseDOM: [
    {
      tag: "li[data-task-item]",
      getAttrs(dom: HTMLElement) {
        const checkbox = dom.querySelector(
          "input[type=checkbox]"
        ) as HTMLInputElement | null;
        return { done: checkbox?.checked ?? false };
      },
    },
  ],
};
