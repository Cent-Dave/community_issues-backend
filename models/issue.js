const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
  {
    reporterName: { type: String, required: true },
    contactInfo: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    location: { type: String, required: true },
    status: { type: String, default: "Pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Issue", issueSchema);
