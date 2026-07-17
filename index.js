const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

const PORT = 3000;

app.get("/home", (req, res) => {
    const filePath = path.join(__dirname, "config", "home.json");

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to read configuration."
            });
        }

        res.json(JSON.parse(data));
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});