const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("Accident Detection Backend Running");
});

// Receive accident alerts
app.post("/api/incidents", (req, res) => {
  console.log("🚨 Accident Alert Received:", req.body);
  res.json({ status: "Alert received successfully" });
});

// IMPORTANT for cloud
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
