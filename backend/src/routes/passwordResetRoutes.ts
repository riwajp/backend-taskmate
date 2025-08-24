import express from "express";
import crypto from "crypto";
import { db } from "../db";
import sendMail from "../services/emailService";
import bcrypt from "bcryptjs";

const router = express.Router();

router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  const user = db.users.find((u) => u.email === email);

  if (!user) return res.status(400).json({ error: "No user with that email" });

  // generate reset token
  const token = crypto.randomBytes(32).toString("hex");
  user.resetToken = token;
  user.resetTokenExpiry = Date.now() + 15 * 60 * 1000;

  // send email
  console.log(
    `Password reset link: http://localhost:5173/reset-password/${token}`
  );

  await sendMail(
    user.email,
    "Reset your password",
    `Click the link to reset your password: http://localhost:5173/reset-password/${token}`
  ).catch(console.error);

  res.json({ message: "Password reset email sent" });
});

router.post("/reset-password", async (req, res) => {
  const { token, password } = req.body;

  const user = db.users.find(
    (u) => u.resetToken === token && u.resetTokenExpiry! > Date.now()
  );

  if (!user) return res.status(400).json({ error: "Invalid or expired token" });

  user.passwordHash = await bcrypt.hash(password, 10);
  user.resetToken = undefined;
  user.resetTokenExpiry = undefined;

  res.json({ message: "Password has been reset" });
});

export default router;
