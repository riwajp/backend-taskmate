import { Request } from "express";

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  resetToken?: string;
  resetTokenExpiry?: number;
}

export type Task = {
  id: string;
  userId: string;
  title: string;
  done: boolean;
};

export interface AuthRequest<
  Params = {},
  ResBody = any,
  ReqBody = any,
  ReqQuery = any
> extends Request<Params, ResBody, ReqBody, ReqQuery> {
  user?: User;
}
