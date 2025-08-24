import bcrypt from "bcryptjs";
import { db } from "../db";
import { v4 as uuidv4 } from "uuid";
import { generateToken } from "../utils/jwt";

export const signup = async (email: string, password: string) => {
  const existing = db.users.find((u) => u.email === email);
  if (existing) throw new Error("User already exists");

  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = { id: uuidv4(), email, passwordHash };
  db.users.push(newUser);

  return { message: "Signup successful" };
};

export const login = async (email: string, password: string) => {
  const user = db.users.find((u) => u.email === email);
  if (!user) throw new Error("Invalid credentials");

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new Error("Invalid credentials");

  const token = generateToken(user.id);
  console.log(`User ${user.id} logged in.`);
  return { token };
};
