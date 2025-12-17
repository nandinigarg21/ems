const mongoose = require("mongoose");
const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");

// ========================
// COMMON COOKIE OPTIONS
// ========================
const cookieOptions = {
    httpOnly: true,
    sameSite: "lax",     // 🔥 REQUIRED for cross-site cookies during local dev
    secure: false,       // 🔥 false on localhost, true on production HTTPS
    expires: new Date(Date.now() + 3600000), // 1 hour
};


exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        const payload = {
            id: user._id,
            email: user.email,
            role: user.role
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '24h'
        });

        user.token = token;
        user.password = undefined;

        res.cookie("token", token, cookieOptions).status(201).json({
            success: true,
            message: "User registered successfully",
            user,
            token,
        });

    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({
            success: false,
            message: "User not registered",
            error: error.message,
        });
    }
};


exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        const user = await User.findOne({ email }).populate("task");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password",
            });
        }

        const payload = {
            id: user._id,
            email: user.email,
            role: user.role,
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: "1h",
        });

        user.token = token;
        user.password = undefined;

        res.cookie("token", token, cookieOptions).status(200).json({
            success: true,
            message: "Login successful",
            user,
            token,
        });

    } catch (error) {
        console.error("Error logging in:", error);
        res.status(500).json({
            success: false,
            message: "Login failed",
            error: error.message,
        });
    }
};


exports.getAllEmployee = async (req, res) => {
    try {
        const employees = await User.find({ role: "employee" }).populate("task");

        return res.status(200).json({
            success: true,
            message: "Fetched all employees",
            employees,
        });

    } catch (error) {
        console.error("Error fetching employees:", error);
        res.status(500).json({
            success: false,
            message: "Error fetching employees",
            error: error.message,
        });
    }
};
