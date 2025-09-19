import jwt from "jsonwebtoken";
import User from "../models/usermodel.js"
import dotenv from "dotenv";


dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

export default async function authmiddleware(req,res,next){
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                success:false,
                message:"Token Missing"
            });
        }
        const token = authHeader.split(' ')[1];
        const payload = jwt.verify(token, SECRET_KEY);
        const user = await User.findOne({email:payload.email}).select("-password -role");
        if(!user){
            return res.status(404).json({success:true, message:"User not found"});
        }

        req.email = payload.email;
        req.role = payload.role;
        
        next();

    }catch(error){
        console.log(error);
        return res.status(500).json({success:false, message:"Server Error"});
    }

}