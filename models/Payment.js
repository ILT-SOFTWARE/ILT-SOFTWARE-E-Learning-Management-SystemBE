const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
  student: { type: String },
  course: { type: String },
  amount: { type: String },
  total: { type: String },
  bank: { type: String },
  date: { type: String },
  status: { type: String, default: "Pending" },
}, { timestamps: true });

module.exports = mongoose.model("Payment", PaymentSchema);