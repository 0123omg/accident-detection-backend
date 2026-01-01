// backend/src/models/incident.model.js
import mongoose from "mongoose";

const IncidentSchema = new mongoose.Schema({
  deviceId: { type: String, default: "unknown" },
  lat: { type: Number, required: false },
  lon: { type: Number, required: false },
  speed: { type: Number, required: false },
  confidence: { type: Number, default: 0 },
  severity: { type: String, enum: ["low","medium","high"], default: "medium" },
  status: { type: String, enum: ["pending","confirmed","cancelled"], default: "pending" },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("Incident", IncidentSchema);
