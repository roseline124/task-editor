import { keymap } from "prosemirror-keymap";
import { Schema } from "prosemirror-model";
import { EditorState, TextSelection, Transaction } from "prosemirror-state";

export function taskItemKeymap(schema: Schema) {
  return keymap({
    Enter: (state: EditorState, dispatch?: (tr: Transaction) => void) => {
      const { $from } = state.selection;
      const parent = $from.node($from.depth);

      if (parent.type.name !== "task-item") return false;

      const { tr } = state;
      const pos = $from.end($from.depth);
      const newTask = schema.nodes["task-item"].createAndFill(); // 스키마에 맞게 콘텐츠 자동 생성

      if (newTask) {
        tr.insert(pos, newTask);
        tr.setSelection(TextSelection.create(tr.doc, pos + 2)); // 다음 줄에 커서 추가. 체크박스 때문에 2칸 더 띄움
        dispatch?.(tr);
        return true;
      }

      return false;
    },
  });
}
