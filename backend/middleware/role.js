// middleware/role.js
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

// Check if user is Admin or Manager
const isAdminOrManager = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(400).json({
        success: false,
        message: "No user found. Authorization denied",
      });
    }

    if (req.user.role === "admin" || req.user.role === "manager") {
      return next();
    }

    return res.status(400).json({
      success: false,
      message: "Access denied: only admin or manager allowed",
    });
  } catch (error) {
    console.error("Role middleware error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error in role middleware",
    });
  }
};

// Check if user is Employee
const isEmployee = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(400).json({
        success: false,
        message: "No user found. Authorization denied",
      });
    }

    if (req.user.role === "employee") {
      return next();
    }

    return res.status(400).json({
      success: false,
      message: "Access denied: only employees allowed",
    });
  } catch (error) {
    console.error("Role middleware error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error in role middleware",
    });
  }
};

module.exports = { isAdminOrManager, isEmployee };


