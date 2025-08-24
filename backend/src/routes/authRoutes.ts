import { Router, Request, Response } from "express";
import * as authController from "../controllers/authController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post("/signup", authController.signup);
router.post("/login", authController.login);

router.get("/verify", authMiddleware, (req: Request, res: Response) => {
  res.json({ valid: true });
});
export default router;
