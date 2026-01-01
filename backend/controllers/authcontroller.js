import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../model/user.js";

export const register = async (req, res) => {
  try {
    console.log("📥 Register request received:", req.body);
    
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      console.log("❌ Missing required fields");
      return res.status(400).json({ message: "All fields are required" });
    }

    console.log("🔍 Checking if user exists...");
    const exists = await User.findOne({ email });
    if (exists) {
      console.log("❌ User already exists");
      return res.status(400).json({ message: "User already exists" });
    }

    console.log("🔐 Hashing password...");
    const hashedPassword = await bcrypt.hash(password, 10);
    
    console.log("📝 Creating user...");
    const user = await User.create({ 
      name, 
      email, 
      password: hashedPassword 
    });

    console.log("✅ User created:", user._id);
    
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d"
    });

    console.log("🎟️ Token generated");

    return res.status(201).json({
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email 
      }
    });
  } catch (err) {
    console.error("💥 Registration error:", err);
    res.status(500).json({ 
      message: err.message,
      error: "Internal server error" 
    });
  }
};

export const login = async (req, res) => {
  try {
    console.log("📥 Login request received:", req.body);
    
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    console.log("🔍 Finding user...");
    const user = await User.findOne({ email });
    if (!user) {
      console.log("❌ User not found");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    console.log("🔑 Comparing password...");
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("❌ Password mismatch");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    console.log("✅ Login successful for user:", user._id);
    
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d"
    });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (err) {
    console.error("💥 Login error:", err);
    res.status(500).json({ 
      message: err.message,
      error: "Internal server error" 
    });
  }
};