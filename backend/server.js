
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const alumniRoutes = require("./routes/alumniRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/alumni", alumniRoutes);

// Connect to MongoDB and start server
const startServer = async () => {
    try {
        await connectDB();

        // Home route
        app.get("/", (req, res) => {
            res.send("Portal Backend Server is Running!");
        });

        // Health check route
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

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();
