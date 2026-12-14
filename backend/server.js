
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Import routes
const alumniRoutes = require("./routes/alumniRoutes");
const mentorshipRoutes = require("./routes/mentorshipRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("ICE Portal Backend is Running!");
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend server is working properly"
  });
});

// Portal route
app.get("/api/portal", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Portal Website Backend",
    data: {
      website: "Portal",
      status: "Active"
    }
  });
});

// Alumni routes
app.use("/api/alumni", alumniRoutes);

// Mentorship routes
app.use("/api/mentorship", mentorshipRoutes);

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
