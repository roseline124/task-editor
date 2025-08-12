import { NodeViewWrapper, type NodeViewProps } from "@tiptap/react";

export const TaskItemNodeView = ({ node, editor }: NodeViewProps) => {
  console.log("🎯 TaskItemNodeView rendered!");
  console.log("Node:", node);
  console.log("Node attrs:", node.attrs);
  console.log("Editor:", editor);

  return (
    <NodeViewWrapper as="li" data-task-item="true">
      <input
        name="task-item-checkbox"
        type="checkbox"
        checked={node.attrs.done}
      />
      <span className="task-text">할 일을 추가하세요</span>
    </NodeViewWrapper>
  );
};
