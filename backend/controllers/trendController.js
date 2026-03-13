const { getQueryTrends } = require("../analytics/trendService");

exports.queryTrends = async (req, res) => {

  try {

    const data = await getQueryTrends();

    res.json(data);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};