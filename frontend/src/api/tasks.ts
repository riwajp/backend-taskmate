import { type Task } from "../types";
import useAuthStore from "../stores/authStore";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

const getAuthHeader = () => {
  const token = useAuthStore.getState().token;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const fetchTasks = async (): Promise<Task[]> => {
  const res = await fetch(`${API_BASE}/tasks`, {
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    } as HeadersInit,
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "Failed to fetch tasks");
  }

  return res.json();
};

export const addTask = async (title: string): Promise<Task> => {
  const res = await fetch(`${API_BASE}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    } as HeadersInit,
    body: JSON.stringify({ title }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "Failed to add task");
  }

  return res.json();
};

export const updateTask = async (id: string, title: string): Promise<Task> => {
  const res = await fetch(`${API_BASE}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    } as HeadersInit,
    body: JSON.stringify({ title }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "Failed to update task");
  }

  return res.json();
};

export const toggleTask = async (id: string): Promise<Task> => {
  const res = await fetch(`${API_BASE}/tasks/${id}/toggle`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    } as HeadersInit,
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "Failed to toggle task");
  }

  return res.json();
};

export const deleteTask = async (id: string): Promise<{ message: string }> => {
  const res = await fetch(`${API_BASE}/tasks/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    } as HeadersInit,
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "Failed to delete task");
  }

  return res.json();
};
