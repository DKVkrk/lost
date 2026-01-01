import express from "express";
import { register, login } from "../controllers/authcontroller.js";

const router = express.Router();

// Signup
router.post("/signup", register);

// Login
router.post("/login", login);

export default router;
