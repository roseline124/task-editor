import { useEffect, useRef } from "react";
import { createEditor } from "../setup";

export default function RichEditor() {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current) {
      createEditor(editorRef.current);
    }
  }, []);

  return (
    <div className="p-4 border rounded-md shadow bg-white">
      <div ref={editorRef} className="prose max-w-none" />
    </div>
  );
}
