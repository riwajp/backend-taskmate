import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskItem = ({ task, onToggle, onDelete }: TaskItemProps) => {
  return (
    <div className="flex items-center justify-between p-2 border rounded">
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
          className="w-4 h-4"
        />
        <span
          className={`select-none ${
            task.done ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </span>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="text-red-500 hover:underline text-sm"
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;
