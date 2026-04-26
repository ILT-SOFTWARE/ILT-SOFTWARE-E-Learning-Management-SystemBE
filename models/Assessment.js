const mongoose = require("mongoose");

const AssessmentSchema = new mongoose.Schema({
  assessment_title: { type: String, required: true },
  course_name: { type: String },
  assessment_type: { type: String },
  deadline: { type: String },
  status: { type: String, default: "Published" },
}, { timestamps: true });

module.exports = mongoose.model("Assessment", AssessmentSchema);