import express from "express"
import { createTask, deleteTask, getTaskStats, getAllTask, getTask, updateStatusOrPriority } from "../../controller/taskController.js"
const router = express.Router()
router.post("/create", createTask)
router.post("/updateTask/:id", updateStatusOrPriority)
router.get("/getTask/:id", getTask)
router.get("/getAllTask", getAllTask)
router.delete("/deleteTask/:id", deleteTask)
router.get("/stats", getTaskStats); // Add this BEFORE /getTask/:id

export default router
