import { useEffect, useRef } from "react";
import { createEditor } from "../setup";

export default function RichEditor() {
  const editorRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);

  // dev 모드에서 strict mode 때문에 두번 렌더링 되는 문제 해결
  useEffect(() => {
    if (!initializedRef.current && editorRef.current) {
      createEditor(editorRef.current);
      initializedRef.current = true;
    }
  }, []);

  return (
    <div className="p-4 border rounded-md shadow bg-white">
      <div ref={editorRef} className="prose max-w-none" />
    </div>
  );
}
