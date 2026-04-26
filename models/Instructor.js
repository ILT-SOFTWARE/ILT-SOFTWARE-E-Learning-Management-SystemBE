const mongoose = require("mongoose");

const InstructorSchema = new mongoose.Schema({
  instructor_id: { type: String },
  full_name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  department: { type: String },
  status: { type: String, default: "Active" },
}, { timestamps: true });

module.exports = mongoose.model("Instructor", InstructorSchema);