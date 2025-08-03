import { Schema } from "prosemirror-model";
import { schema as basicSchema } from "prosemirror-schema-basic";
import { taskItemNodeSpec } from "./task-item-node";
import { lineThrough } from "./marks/line-through";

// 기존 nodes 복사해서 수정
const nodes = basicSchema.spec.nodes
  .update("paragraph", {
    ...basicSchema.spec.nodes.get("paragraph"),
  })
  .addBefore("paragraph", "task-item", taskItemNodeSpec);

const marks = basicSchema.spec.marks.update("line-through", lineThrough);

export const editorSchema = new Schema({
  nodes,
  marks,
});

export const lineThroughMark = editorSchema.marks["line-through"].create();
