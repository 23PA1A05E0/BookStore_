const express = require("express");
const path = require("path");
const fs = require("fs");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const compression = require("compression");
const mongoose = require("mongoose");
const testRoutes = require("./routes/testRoutes");
const bookRoutes = require("./routes/bookRoutes");

const connectDB = require("./config/db");
const { seedIfEmpty } = require("./utils/seedData");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const userRoutes = require("./routes/userRoutes");

dotenv.config({ path: path.resolve(__dirname, ".env") });

const app = express();
let lastDbError = null;
let seededChecked = false;

const attemptDbConnection = async () => {
  const result = await connectDB({ exitOnFailure: false });
  if (result.connected) {
    lastDbError = null;
    if (!seededChecked) {
      seededChecked = true;
      try {
        await seedIfEmpty();
      } catch (err) {
        console.error("Auto-seed check failed:", err.message);
      }
    }
  } else {
    lastDbError = result.error;
    setTimeout(attemptDbConnection, 15000);
  }
};

// Middleware
app.use(compression());
app.use(
  cors({
    origin: process.env.FRONTEND_URL
      ? process.env.FRONTEND_URL.split(",").map((origin) => origin.trim())
      : true,
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan("dev"));

// Health Check Route (for Render & monitoring)
app.get("/api/health", (req, res) => {
  const readyState = mongoose.connection.readyState;
  res.json({
    status: readyState === 1 ? "ok" : "degraded",
    dbConnected: readyState === 1,
    dbError: readyState === 1 ? null : lastDbError,
    message: "BookStore API is running",
  });
});

// Fail fast if DB is not connected yet instead of buffering for 10s
app.use("/api", (req, res, next) => {
  if (req.path === "/health") return next();
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: lastDbError
        ? `Database unavailable: ${lastDbError}`
        : "Database is still connecting, please try again shortly.",
    });
  }
  next();
});

// API Routes
app.use("/api/test", testRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);

// Serve Frontend build in production / when Frontend/dist exists
const frontendDistPath = path.resolve(__dirname, "../Frontend/dist");
const frontendIndexPath = path.join(frontendDistPath, "index.html");

if (fs.existsSync(frontendIndexPath)) {
  app.use(express.static(frontendDistPath));
  app.get("/{*splat}", (req, res, next) => {
    if (req.path.startsWith("/api")) {
      return next();
    }
    res.sendFile(frontendIndexPath);
  });
} else {
  app.get("/", (req, res) => {
    res.json({
      message: "Welcome to BookStore API",
    });
  });
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  attemptDbConnection();
});
