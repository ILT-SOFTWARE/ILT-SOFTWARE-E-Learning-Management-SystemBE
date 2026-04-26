const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/assessmentController");

router.get("/", ctrl.getAll);
router.get("/report", ctrl.getReport);
router.post("/", ctrl.create);
router.put("/:id", ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;