const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  student_id: { type: String },
  full_name: { type: String, required: true },
  dob: { type: String },
  gender: { type: String },
  residential_address: { type: String },
  email_address: { type: String },
  phone_number: { type: String },
  courses: { type: Array, default: [] },
  enrollment_date: { type: String },
  status: { type: String, default: "Active" },
}, { timestamps: true });

module.exports = mongoose.model("Student", StudentSchema);