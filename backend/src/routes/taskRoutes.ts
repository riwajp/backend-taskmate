import { Router } from "express";
import * as taskController from "../controllers/taskController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.use(authMiddleware);

router.get("/", taskController.getTasks);
router.post("/", taskController.addTask);
router.put("/:id", taskController.updateTask);
router.patch("/:id/toggle", taskController.toggleTask);
router.delete("/:id", taskController.deleteTask);

export default router;
