const AssessmentEvaluation = require("../models/AssessmentEvaluation");

exports.getAll = async (req, res) => {
  try {
    const data = await AssessmentEvaluation.find();
    res.json({ data });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.create = async (req, res) => {
  try {
    const item = await AssessmentEvaluation.create(req.body);
    res.json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.update = async (req, res) => {
  try {
    const item = await AssessmentEvaluation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.remove = async (req, res) => {
  try {
    await AssessmentEvaluation.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) { res.status(500).json({ error: err.message }); }
};