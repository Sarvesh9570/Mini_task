
import express from "express";
import { loginUser, createUser, getdata} from "../controller/usercontroller.js";
import authmiddleware from "../authmiddleware/authmiddleware.js"

const router = express.Router();


router.post('/signup', createUser);
router.post('/login', loginUser);
router.get('/dashboard', authmiddleware, getdata);

export default router;


