import { NextFunction, Response } from "express";
import { verifyToken } from "../utils/jwt";
import { db } from "../db";
import { AuthRequest } from "../types";

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const header = req.headers["authorization"];

  const token = header?.split(" ")[1] ?? "";
  try {
    const decoded = verifyToken(token);
    const user = db.users.find((u) => u.id === decoded.userId);
    if (!user) return res.status(401).json({ error: "Invalid user" });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};
