import { EditorState } from "prosemirror-state";
import { EditorView } from "prosemirror-view";
import { editorSchema } from "./schema";

import "prosemirror-view/style/prosemirror.css";

export function createEditor(element: HTMLElement) {
  const state = EditorState.create({
    schema: editorSchema,
  });

  new EditorView(element, {
    state,
  });
}
