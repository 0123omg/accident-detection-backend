// backend/src/routes/incidents.js
import express from "express";
import Incident from "../models/incident.model.js";

const router = express.Router();

// GET /api/incidents
router.get("/", async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ timestamp: -1 }).limit(500);
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// POST /api/incidents
router.post("/", async (req, res) => {
  try {
    const body = req.body;
    const doc = new Incident({
      deviceId: body.deviceId,
      lat: body.lat,
      lon: body.lon,
      speed: body.speed,
      confidence: body.confidence,
      severity: body.severity || (body.confidence >= 0.8 ? "high" : (body.confidence >= 0.5 ? "medium" : "low")),
      status: body.status || "pending",
      timestamp: body.timestamp ? new Date(body.timestamp) : undefined
    });
    const saved = await doc.save();

    // emit via socket (server sets io on app)
    if (req.app.get("io")) req.app.get("io").emit("new-incident", saved);

    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed saving incident" });
  }
});

// PATCH /api/incidents/:id  (for updates like confirming)
router.patch("/:id", async (req, res) => {
  try {
    const update = req.body;
    const saved = await Incident.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!saved) return res.status(404).json({ error: "Not found" });
    if (req.app.get("io")) req.app.get("io").emit("update-incident", saved);
    res.json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed updating incident" });
  }
});

export default router;
