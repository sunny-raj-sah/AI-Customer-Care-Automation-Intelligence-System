const Query = require("../models/Query");

const getIssueDistribution = async () => {

  const totalQueries = await Query.countDocuments();

  const aggregation = await Query.aggregate([
    {
      $group: {
        _id: "$category",
        count: { $sum: 1 }
      }
    }
  ]);

  const result = aggregation.map(item => ({
    category: item._id,
    count: item.count,
    percentage: ((item.count / totalQueries) * 100).toFixed(2)
  }));

  return result;
};

module.exports = { getIssueDistribution };