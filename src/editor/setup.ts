import { EditorState } from "prosemirror-state";
import { EditorView } from "prosemirror-view";
import { DOMParser } from "prosemirror-model";
import { editorSchema } from "./schema";
import "prosemirror-view/style/prosemirror.css";
import { TaskItemPlugin } from "./plugins/task-item-plugin.tsx";
import { taskItemKeymap } from "./plugins/addTaskItem";
import { TaskItemView } from "./components/TaskItemView.tsx";

export function createEditor(element: HTMLElement) {
  // 초기 문서에 task-item 노드 포함
  const content = document.createElement("div");
  content.innerHTML = `
    <li data-task-item="true">
      <input name="task-item-checkbox" type="checkbox" contenteditable="false">
      <span class="task-text">첫 번째 할 일</span>
    </li>
  `;

  const doc = DOMParser.fromSchema(editorSchema).parse(content);

  const state = EditorState.create({
    schema: editorSchema,
    doc,
    plugins: [taskItemKeymap(editorSchema), TaskItemPlugin],
  });

  new EditorView(element, {
    state,
    nodeViews: {
      "task-item": (node) => {
        return new TaskItemView(node);
      },
    },
  });
}
