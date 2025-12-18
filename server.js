const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const TEMP_THRESHOLD = 28;

const IS_PRODUCTION = process.env.NODE_ENV === "production";
const DATA_FILE = path.join(__dirname, "sensorData.json");

// Serve frontend
app.use(express.static("public"));

// Create data file only in local
if (!IS_PRODUCTION && !fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}
app.get("/sensor-data", (req, res) => {

    const sensors = [
        { id: "Sensor-1", location: "Room A" },
        { id: "Sensor-2", location: "Room B" },
        { id: "Sensor-3", location: "Room C" }
    ];

    const readings = sensors.map(sensor => {
        const temperature = +(20 + Math.random() * 15).toFixed(2);
        const humidity = +(40 + Math.random() * 20).toFixed(2);

        return {
            sensorId: sensor.id,
            location: sensor.location,
            temperature,
            humidity,
            alert: temperature > TEMP_THRESHOLD,
            timestamp: new Date().toISOString()
        };
    });

    // Save only locally
    if (!IS_PRODUCTION) {
        const existing = JSON.parse(fs.readFileSync(DATA_FILE));
        existing.push(...readings);
        fs.writeFileSync(DATA_FILE, JSON.stringify(existing, null, 2));
    }

    res.json(readings);
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
