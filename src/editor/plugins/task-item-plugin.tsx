import { Plugin } from "prosemirror-state";
import { lineThroughMark } from "../schema";

export const TaskItemPlugin = new Plugin({
  props: {
    handleDOMEvents: {
      click(view, event) {
        if ((event.target as HTMLInputElement).type !== "checkbox") {
          return false;
        }

        const { state } = view;
        const { selection } = state;
        const { $from } = selection;
        const node = $from.parent;

        if (node?.type.name === "task-item") {
          const startPos = $from.start($from.depth);
          const endPos = $from.end($from.depth);
          const isDone = node.attrs.done;

          // 체크박스 상태 토글
          const tr = view.state.tr.setNodeMarkup(
            $from.before($from.depth),
            undefined,
            {
              ...node.attrs,
              done: !isDone,
            }
          );

          // done 상태에 따라 line-through mark 토글
          if (!isDone) {
            // 완료 상태로 변경: line-through mark 추가
            tr.addMark(startPos, endPos, lineThroughMark);
          } else {
            // 미완료 상태로 변경: line-through mark 제거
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
