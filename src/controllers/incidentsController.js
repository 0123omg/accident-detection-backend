const Incident = require("../models/Incident");

async function createIncident(req, res) {
  try {
    const { lat, lon, speed, confidence, deviceId, severity, meta } = req.body;
    const inc = new Incident({
      deviceId,
      lat, lon, speed, confidence, severity, meta,
      status: "pending",
    });
    const saved = await inc.save();

    // emit via socket.io if available
    if (req.app.get('io')) {
      req.app.get('io').emit('new-incident', saved);
    }

    return res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}

async function listIncidents(req, res) {
  try {
    const incidents = await Incident.find().sort({ timestamp: -1 }).limit(500);
    return res.json(incidents);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}

async function updateIncident(req, res) {
  try {
    const id = req.params.id;
    const data = req.body;
    const updated = await Incident.findByIdAndUpdate(id, data, { new: true });
    return res.json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}

module.exports = {
  createIncident,
  listIncidents,
  updateIncident
};
