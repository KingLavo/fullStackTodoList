import { Router } from "express";
import multer from "multer"
import  { loginUser, createUser} from '../controllers/usersControllers';
import { fileName, fileFilter } from "../middleware/multerMiddleWare";

const router = Router();

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: fileName 
})

const upload = multer({
    storage: storage,
    fileFilter: fileFilter
})

//router to signup a user
router.post('/signup', upload.single("profileImg"), createUser);

// route to login a user
router.post("/login", loginUser)


export default router;