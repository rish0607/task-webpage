import express from "express";
import { protect } from "../middleware/authmiddle.js";
import {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
} from "../controllers/taskcontroller.js";

const router = express.Router();

router.get("/", protect, getTasks);
router.post("/", protect, createTask);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

export default router;
