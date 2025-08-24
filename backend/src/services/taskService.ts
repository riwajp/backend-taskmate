import { db } from "../db";
import { v4 as uuidv4 } from "uuid";

export const getTasks = (userId: string) => {
  return db.tasks.filter((t) => t.userId === userId);
};

export const addTask = (userId: string, title: string) => {
  const newTask = { id: uuidv4(), userId, title, done: false };
  db.tasks.push(newTask);
  return newTask;
};

export const updateTask = (userId: string, id: string, title: string) => {
  const task = db.tasks.find((t) => t.id === id && t.userId === userId);
  if (!task) throw new Error("Task not found");
  task.title = title;
  return task;
};

export const toggleTask = (userId: string, id: string) => {
  const task = db.tasks.find((t) => t.id === id && t.userId === userId);
  if (!task) throw new Error("Task not found");
  task.done = !task.done;
  return task;
};

export const deleteTask = (userId: string, id: string) => {
  const index = db.tasks.findIndex((t) => t.id === id && t.userId === userId);
  if (index === -1) throw new Error("Task not found");
  db.tasks.splice(index, 1);
  return { message: "Deleted successfully" };
};
