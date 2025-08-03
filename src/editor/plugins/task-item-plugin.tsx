import { Plugin } from "prosemirror-state";
import { lineThroughMark } from "../schema";

export const TaskItemPlugin = new Plugin({
  props: {
    handleDOMEvents: {
      click(view, event) {
        const target = event.target as HTMLInputElement;

        // 체크박스가 아니면 무시
        if (target.type !== "checkbox") {
          return false;
        }

        // 체크박스 위치 기준으로 정확한 문서 내 offset 구함
        const pos = view.posAtDOM(target, 0);
        if (pos === null) return false;

        const resolvedPos = view.state.doc.resolve(pos);
        const node = resolvedPos.node(resolvedPos.depth);

        if (node?.type.name === "task-item") {
          const nodePos = resolvedPos.before(resolvedPos.depth); // task-item 시작 위치
          const startPos = nodePos + 1; // text 시작
          const endPos = nodePos + node.nodeSize - 1; // text 끝
          const isDone = node.attrs.done;

          const tr = view.state.tr.setNodeMarkup(nodePos, undefined, {
            ...node.attrs,
            done: !isDone,
          });

          if (!isDone) {
            tr.addMark(startPos, endPos, lineThroughMark);
          } else {
            tr.removeMark(startPos, endPos, lineThroughMark);
          }

          view.dispatch(tr);
          return true;
        }

        return false;
      },
    },
  },
});
