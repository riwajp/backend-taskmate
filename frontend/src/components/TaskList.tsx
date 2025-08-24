import type { Task } from "../types";
import TaskItem from "./TaskItem";

interface TaskListProps {
  filter: "active" | "done";
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskList = ({ filter, tasks, onToggle, onDelete }: TaskListProps) => {
  const filtered = tasks.filter((t) => (filter === "done" ? t.done : !t.done));

  if (!filtered.length) {
    return <p className="text-gray-500 text-center">No tasks here.</p>;
  }

  return (
    <div className="space-y-2">
      {filtered.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
