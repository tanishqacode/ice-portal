
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("Portal Backend Server is Running!");
});


app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Backend server is working properly"
    });
});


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
