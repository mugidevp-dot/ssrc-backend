const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// Home Route
app.get("/", (req, res) => {
    res.send("🚀 SSRC Backend is Running Successfully!");
});

// Notifications API
app.get("/api/notifications", (req, res) => {
    res.json([
        {
            id: 1,
            title: "TNPSC Group IV Notification Released",
            category: "TNPSC",
            date: "2026-07-05",
            source: "TNPSC",
            link: "https://www.tnpsc.gov.in"
        },
        {
            id: 2,
            title: "New Aadhaar Update",
            category: "UIDAI",
            date: "2026-07-04",
            source: "UIDAI",
            link: "https://uidai.gov.in"
        }
    ]);
});

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});