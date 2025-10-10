import express from "express";
import {
  getAllTasks,
  getByName,
  addNewTask,
  editTask,
  deleteTask,
} from "../controller/tasksController.js";
const router = express.Router();

router.get("/", getAllTasks);
router.get("/:id", getByName);
router.post("/", addNewTask);
router.put("/:id", editTask);
router.delete("/:id", deleteTask);

export default router;
