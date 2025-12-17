const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ------------------- CORS FIX START -------------------

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173"
];

// Custom CORS middleware (handles preflight + credentials)
app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (allowedOrigins.includes(origin)) {
    res.header("Access-Control-Allow-Origin", origin);
  }

  res.header("Access-Control-Allow-Credentials", "true");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

// Additionally use express CORS (safe)
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

// ------------------- CORS FIX END ---------------------

connectDB();

app.use(express.json());
app.use(cookieParser());

// Routes
const taskRoutes = require("./routes/taskRoute");
app.use("/task", taskRoutes);

const userRoutes = require("./routes/userRoute");
app.use("/user", userRoutes);

app.get("/", (req, res) => {
  res.send("EMS working");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
