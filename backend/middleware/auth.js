const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const auth = (req, res, next) => {
  try {
    // Extract token
    const authHeader = req.header("Authorization");
    const token =
      req.cookies?.token ||
      req.body?.token ||
      (authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : null);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Token missing from request.",
      });
    }

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach decoded user to request
    req.user = decoded;

    // Optional: debug logging (remove in production)
    console.log("✅ Authenticated user:", decoded);

    next(); // proceed to next middleware/controller
  } catch (error) {
    console.error("❌ Auth error:", error.message);

    if (error.name === "TokenExpiredError") {
      return res.status(403).json({
        success: false,
        message: "Session expired. Please log in again.",
      });
    }

    return res.status(403).json({
      success: false,
      message: "Invalid or unauthorized token.",
    });
  }
};

module.exports = auth;
