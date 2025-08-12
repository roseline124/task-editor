import { Mark } from "@tiptap/core";

export const LineThroughMark = Mark.create({
  name: "lineThrough",
  parseHTML: () => [{ tag: "s" }],
  renderHTML: () => ["s", 0],
  inclusive: false, // cursor가 위치했을 때 자동으로 활성화되지 않도록
});
