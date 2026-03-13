const express = require("express");
const router = express.Router();

const { issueDistribution } = require("../controllers/analyticsController");

router.get("/analytics/distribution", issueDistribution);

module.exports = router;