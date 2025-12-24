import express from "express";
import Task from "../models/Task";
import { authMiddleware } from "../middleware/auth.middleware";

const router = express.Router();

// All task routes require authentication
router.use(authMiddleware);

router.post("/", async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      userId: (req as any).userId
    });
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: "Failed to create task", error });
  }
});

router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find({ userId: (req as any).userId });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks", error });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (task.userId.toString() !== (req as any).userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete task", error });
  }
});

export default router;
