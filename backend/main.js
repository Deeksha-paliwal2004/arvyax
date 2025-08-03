// main.js
import mongoose from "mongoose";
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"; 
import cors from "cors";
import dotenv from "dotenv";
import sessionroutes from "./routes/sessionroutes.js" 
 
import { User } from "./models/User.js";


dotenv.config();

let conn = await mongoose.connect(process.env.MONGO_URI) 
  
const app = express()
// fallback value 3000
const port = process.env.PORT || 3000
app.use(express.json());
app.use(cors());
app.use('/sessionroutes',sessionroutes)

app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});


app.post('/login', async (req,res)=>{
   try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email }).select("+password_hash");

    if (!user) return res.status(404).json({ message: "User not found" });

    // Compare passwords
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Generate JWT
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || "secret", {
      expiresIn: "1h",
    });

     


    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})

app.post('/register', async (req,res)=>{
  try {
    const { email, password } = req.body;
    console.log(password)

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

     

    // Create new user
    const user = await User.create({ email, password_hash: password });

    res.status(201).json({ message: "User registered", userId: user._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}) 
app.listen(port, () =>
  console.log(`🚀 Server running on port ${port}`)
);