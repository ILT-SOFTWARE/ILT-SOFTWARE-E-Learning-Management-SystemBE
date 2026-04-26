const mongoose = require("mongoose");

const AssessmentEvaluationSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  course: { type: String },
  assessmentTitle: { type: String },
  marks: { type: Number },
  grade: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("AssessmentEvaluation", AssessmentEvaluationSchema);