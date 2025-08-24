import { Response } from "express";
import { z } from "zod";
import * as taskService from "../services/taskService";
import { AuthRequest } from "../types";

const taskSchema = z.object({
  title: z.string().min(1),
});

export const getTasks = (req: AuthRequest, res: Response) => {
  const tasks = taskService.getTasks(req.user!.id);
  res.json(tasks);
};

export const addTask = (req: AuthRequest, res: Response) => {
  try {
    const { title } = taskSchema.parse(req.body);
    const task = taskService.addTask(req.user!.id, title);
    res.json(task);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const updateTask = (req: AuthRequest<{ id: string }>, res: Response) => {
  try {
    const { title } = taskSchema.parse(req.body);
    const task = taskService.updateTask(req.user!.id, req.params.id, title);
    res.json(task);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const toggleTask = (req: AuthRequest<{ id: string }>, res: Response) => {
  try {
    const task = taskService.toggleTask(req.user!.id, req["params"].id);
    res.json(task);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteTask = (req: AuthRequest<{ id: string }>, res: Response) => {
  try {
    const result = taskService.deleteTask(req.user!.id, req["params"].id);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
