const mongoose = require("mongoose");

const violationSchema = new mongoose.Schema(
  {
    id: String,
    impact: String, // "critical" | "serious" | "moderate" | "minor"
    description: String,
    help: String,
    helpUrl: String,
    nodes: [{ html: String, target: [String] }],
  },
  { _id: false },
);

const scanSchema = new mongoose.Schema(
  {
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
