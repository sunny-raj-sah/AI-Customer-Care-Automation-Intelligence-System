const { getIssueDistribution } = require("../analytics/analyticsService");

exports.issueDistribution = async (req, res) => {
  try {

    const data = await getIssueDistribution();

    res.json(data);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
};