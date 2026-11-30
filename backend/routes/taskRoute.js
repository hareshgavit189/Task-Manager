import express from 'express';
import { 
    createTask, 
    deleteTask, 
    getAllTasks, 
    getCompletedTasks, 
    getPendingTasks, 
    patchTask
} from '../controllers/taskController.js';

const router = express.Router();

router.post("/task", createTask);
router.get("/tasks", getAllTasks);
router.get("/pendingTasks", getPendingTasks);
router.get("/completedTasks", getCompletedTasks);
router.patch("/task/patch/:id", patchTask)
router.delete("/task/delete/:id", deleteTask);


export default router;
