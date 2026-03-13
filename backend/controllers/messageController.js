const Query = require("../models/Query");
const classifyQuery = require("../services/aiClassifier");

exports.bulkMessages = async (req, res) => {
  try {

    const messages = req.body.messages;

    const results = [];

    for (const msg of messages) {

      const category = await classifyQuery(msg.message);

      const saved = await Query.create({
        message: msg.message,
        source: msg.source,
        category
      });

      results.push(saved);
    }

    res.json({
      message: "Bulk messages processed",
      total: results.length,
      data: results
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.receiveMessage = async (req, res) => {
  try {
    const { message, source } = req.body;

    const category = await classifyQuery(message);

    const savedQuery = await Query.create({
      message,
      source,
      category
    });

    res.json(savedQuery);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};