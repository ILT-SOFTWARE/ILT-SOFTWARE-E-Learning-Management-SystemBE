const Assessment = require("../models/Assessment");

exports.getAll = async (req, res) => {
  try {
    const assessments = await Assessment.find();
    res.json({ data: assessments });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getReport = async (req, res) => {
  try {
    const total = await Assessment.countDocuments();
    const published = await Assessment.countDocuments({ status: "Published" });
    const expired = await Assessment.countDocuments({ status: "Expired" });
    const data = await Assessment.find();
    res.json({ total_assessments: total, published_assessments: published, expired_assessments: expired, data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const assessment = await Assessment.create(req.body);
    res.json(assessment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const assessment = await Assessment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(assessment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await Assessment.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};