const express = require("express");
const router = express.Router();

const { queryTrends } = require("../controllers/trendController");

router.get("/analytics/trends", queryTrends);

module.exports = router;