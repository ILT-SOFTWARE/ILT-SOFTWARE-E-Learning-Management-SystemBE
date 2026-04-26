const Payment = require("../models/Payment");

exports.getAll = async (req, res) => {
  try {
    const payments = await Payment.find();
    res.json({ data: payments });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.create = async (req, res) => {
  try {
    const { amount, total } = req.body;
    // Auto calculate status
    const status = Number(amount) >= Number(total) && Number(total) > 0
      ? "Paid"
      : "Pending";

    const payment = await Payment.create({ ...req.body, status });
    res.json(payment);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.update = async (req, res) => {
  try {
    const { amount, total } = req.body;
    // Auto calculate status on update too
    const status = Number(amount) >= Number(total) && Number(total) > 0
      ? "Paid"
      : "Pending";

    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { ...req.body, status },
      { new: true }
    );
    res.json(payment);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.remove = async (req, res) => {
  try {
    await Payment.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) { res.status(500).json({ error: err.message }); }
};