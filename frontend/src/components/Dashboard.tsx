import { useEffect, useState } from "react";
import useAuthStore from "../stores/authStore";
import TaskInput from "./TaskInput";
import TaskList from "./TaskList";
import * as taskApi from "../api/tasks";

export type Task = {
  id: string;
  title: string;
  done: boolean;
};

const Dashboard = () => {
  const [tab, setTab] = useState<"active" | "done">("active");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const logout = useAuthStore((s) => s.logout);

  const fetchAllTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskApi.fetchTasks();
      setTasks(data);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllTasks();
  }, []);

  const handleAdd = async (title: string) => {
    try {
      const newTask = await taskApi.addTask(title);
      setTasks((prev) => [newTask, ...prev]);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
    }
  };

  const handleToggle = async (id: string) => {
    try {
      const updated = await taskApi.toggleTask(id);
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, done: updated.done } : t))
      );
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
    }
  };

  const filteredTasks = tasks.filter((t) =>
    tab === "active" ? !t.done : t.done
  );

  return (
    <div className="flex justify-center py-10">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">Task Manager</h1>
          <button
            onClick={logout}
            className="text-sm text-red-500 hover:underline"
          >
            Logout
          </button>
        </div>

        <TaskInput onAdd={handleAdd} />

        <div className="flex border-b mb-4">
          <button
            onClick={() => setTab("active")}
            className={`flex-1 py-2 ${
              tab === "active"
                ? "border-b-2 border-blue-500 font-bold"
                : "text-gray-500"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setTab("done")}
            className={`flex-1 py-2 ${
              tab === "done"
                ? "border-b-2 border-blue-500 font-bold"
                : "text-gray-500"
            }`}
          >
            Done
          </button>
        </div>

        {loading && <p className="text-center text-gray-500">Loading...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        <TaskList
          filter={tab}
          tasks={filteredTasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default Dashboard;
