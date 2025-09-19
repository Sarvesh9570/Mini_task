
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/usermodel.js";
import dotenv from "dotenv"



dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;


export const createUser = async (req, res) => {
    try {
        const { name, email, phone, age, password } = req.body;
        if (!name || !email || !phone || !age || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ status: false, error: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const userAdded = await User.create({ name, email, phone, age, password: hashedPassword });
        res.status(201).json({ userAdded, message: 'User signed up successfully' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};


export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, message: "Enter correct username" });
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ error: "Enter Correct Password" });
        }
        const token = jwt.sign({ email: user.email, role: user.role }, SECRET_KEY, { expiresIn: "2h" });

        res.status(200).json({ success: true, message: "User logged in", token, role:user.role });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};



export const getdata = async (req, res) => {
  try {
    const role = req.role;
    const email = req.email;

    if (role === "admin") {

        //const user = await User.find({role:{$ne:role}},{password:0, role:0}).sort({role:1});
        // if we want to show all the user with its role
        
        const users = await User.find(
            {email:{$ne:email}},
            {password:0, role:0}
        )
        if (!users || users.length === 0) {
            return res.status(404).json({ success: false, message: "No user found" });
        }
        console.log("getdata admin ")

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        });
    }

    if (role === "student") {
            console.log("getdata students");
        const user = await User.findOne({ email:email }).select("-password -role");
        if (!user) {
            res.status(404).json({ success: false, message: "User not Found" });
        }
        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            data: [user], // wrap in array for frontend
        });
    }

    return res.status(403).json({ success: false, message: "Unauthorized role" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


