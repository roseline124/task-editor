import { EditorState } from "prosemirror-state";
import { EditorView } from "prosemirror-view";
import { DOMParser } from "prosemirror-model";
import { editorSchema } from "./schema";
import "prosemirror-view/style/prosemirror.css";

export function createEditor(element: HTMLElement) {
  const content = document.createElement("div");

  const doc = DOMParser.fromSchema(editorSchema).parse(content);

  const state = EditorState.create({
    schema: editorSchema,
    doc,
  });

  new EditorView(element, {
    state,
  });
}
