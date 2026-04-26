const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema({
  course_id: { type: String },
  course_name: { type: String, required: true },
  course_fee: { type: String },
  level: { type: String },
  department: { type: String },
  instructor_name: { type: String },
  status: { type: String, default: "active" },
}, { timestamps: true });

module.exports = mongoose.model("Course", CourseSchema);