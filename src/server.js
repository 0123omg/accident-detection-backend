const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let incidents = [];

// Receive accident alert
app.post("/api/incidents", (req, res) => {
  incidents.unshift(req.body);
  console.log("Accident Received:", req.body);
  res.json({ status: "received" });
});

// Get all incidents
app.get("/api/incidents", (req, res) => {
  res.json(incidents);
});

// IMPORTANT for global server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
