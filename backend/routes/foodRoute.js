import express from "express"
import { addFood,listFood,removeFood } from "../controllors/foodControllor.js"


import multer from "multer"


const foodRouter = express.Router();


//Image Storage Engine

const storage=multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`)
    }
})
const upload=multer({storage:storage})//using diskStorage stores image in uploads folder

foodRouter.post("/add",upload.single("image"),addFood);//upload.single("image"):middleware that processes one uploaded file
foodRouter.get("/list",listFood);
foodRouter.post("/remove",removeFood);






export default foodRouter;