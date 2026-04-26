const mongoose = require("mongoose");

const BankAccountSchema = new mongoose.Schema({
  bank_account_id: { type: Number },
  bank_name: { type: String, required: true },
  branch: { type: String },
  account_number: { type: String },
  holder_name: { type: String },
  account_name: { type: String },
  initial_balance: { type: Number, default: 0 },
  total_balance: { type: Number, default: 0 },
  pending_balance: { type: Number, default: 0 },
  status: { type: String, default: "Active" },
}, { timestamps: true });

module.exports = mongoose.model("BankAccount", BankAccountSchema);