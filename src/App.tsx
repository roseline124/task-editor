import "prosemirror-view/style/prosemirror.css";
import TaskEditor from "./editor/components/TaskEditor";

export default function App() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-4">📝 Task Rich Editor</h1>
      <TaskEditor />
    </main>
  );
}
