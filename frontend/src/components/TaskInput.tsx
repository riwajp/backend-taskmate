import { useState } from "react";

const TaskInput = ({ onAdd }: { onAdd: (title: string) => void }) => {
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (title.trim()) {
      onAdd(title);
      setTitle("");
    }
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 p-2 border rounded"
      />
      <button
        onClick={handleAdd}
        className="bg-green-500 text-white px-4 rounded hover:bg-green-600"
      >
        Add
      </button>
    </div>
  );
};

export default TaskInput;
