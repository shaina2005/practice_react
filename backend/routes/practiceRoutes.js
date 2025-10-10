import express from "express"
import {getAll , addNew , editTask , deleteTask} from "../controller/practiceController.js"    
const router = express.Router();

router.get("/",getAll);
router.post("/",addNew);
router.put("/",editTask);
router.delete("/:id",deleteTask);

export default router;



