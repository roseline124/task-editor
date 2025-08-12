import { useEditor, EditorContent, EditorContext } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useMemo } from "react";
import { TaskItemNode } from "../schema/TaskItemNode";
import { LineThroughMark } from "../schema/marks/LineThroughMark";

const TaskEditor = () => {
  const editor = useEditor({
    extensions: [StarterKit, TaskItemNode, LineThroughMark],
    content: {
      type: "doc", // 무조건 doc 타입으로 시작해야 함
      content: [
        {
          type: "taskItem",
          attrs: { done: false },
          content: [
            {
              type: "text",
              text: "할 일을 추가하세요",
            },
          ],
        },
      ],
    },
    onBeforeCreate({ editor }) {
      console.log("=== Extensions ===");
      editor.extensionManager.extensions.forEach((ext) => {
        console.log(`Extension: ${ext.name}, type: ${ext.type}`);
      });
    },
    onCreate({ editor }) {
      console.log("=== Content ===");
      console.log("Editor content:", editor.getJSON());
      console.log("Editor HTML:", editor.getHTML());
      console.log("Editor state:", editor.state.doc.toJSON());
    },
  });

  const providerValue = useMemo(() => ({ editor }), [editor]);

  return (
    <EditorContext.Provider value={providerValue}>
      <EditorContent editor={editor} />
    </EditorContext.Provider>
  );
};

export default TaskEditor;
