import express from 'express';
import {getTask , createTask , deleteTask} from '../controllers/task.controller.js';


const router = express.Router();

router.get("/",getTask);
router.post("/create",createTask);
router.delete("/:id",deleteTask);

export default router;