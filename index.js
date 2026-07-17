const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();

// Enable CORS
app.use(cors());

// Render provides PORT automatically.
// Locally it will fall back to 3000.
const PORT = process.env.PORT || 3000;

// Root Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "🚀 SDUI Backend is running."
    });
});

// Home Configuration API
app.get("/home", (req, res) => {
    const filePath = path.join(__dirname, "config", "home.json");

    fs.readFile(filePath, "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to read configuration."
            });
        }

        try {
            const config = JSON.parse(data);

            res.json(config);

        } catch (error) {

            return res.status(500).json({
                success: false,
                message: "Invalid JSON configuration."
            });

        }

    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});