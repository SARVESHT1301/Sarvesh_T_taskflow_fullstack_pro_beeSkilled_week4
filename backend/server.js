const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect to Database
connectDB();

// Routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/tasks", require("./routes/taskRoutes"));
app.use("/upload", require("./routes/uploadRoutes"));

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ message: "Server is running" });
});

// Serve frontend build if it exists (optional)
const frontendDist = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));

  // Serve index.html for any non-API route
  app.get('*', (req, res, next) => {
    // Allow API routes to behave normally
    if (req.path.startsWith('/api') || req.path.startsWith('/auth') || req.path.startsWith('/tasks') || req.path.startsWith('/upload')) {
      return next();
    }

    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}


// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 TaskFlow Pro Backend running on port ${PORT}`);
});
