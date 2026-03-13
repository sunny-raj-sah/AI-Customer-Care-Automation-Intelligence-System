const Query = require("../models/Query");

const getQueryTrends = async () => {

  const trends = await Query.aggregate([
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
        },
        count: { $sum: 1 }
      }
    },
    { $sort: { "_id": 1 } }
  ]);

  return trends.map(item => ({
    date: item._id,
    queries: item.count
  }));
};

module.exports = { getQueryTrends };