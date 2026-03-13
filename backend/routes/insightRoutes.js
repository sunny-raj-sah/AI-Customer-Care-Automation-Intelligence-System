const express = require("express");
const router = express.Router();

const { getInsights } = require("../controllers/insightController");

router.get("/analytics/insights", getInsights);

module.exports = router;