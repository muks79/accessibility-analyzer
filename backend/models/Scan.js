// backend/models/Scan.js
const mongoose = require("mongoose");

const violationSchema = new mongoose.Schema(
  {
    id: String,
    impact: String,
    description: String,
    help: String,
    helpUrl: String,
    nodes: [{ html: String, target: [String] }],
  },
  { _id: false },
);

const scanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // NEW
    url: { type: String, required: true },
    score: { type: Number, default: null },
    violations: [violationSchema],
    status: {
      type: String,
      enum: ["completed", "failed"],
      default: "completed",
    },
    error: { type: String, default: null },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Scan", scanSchema);
