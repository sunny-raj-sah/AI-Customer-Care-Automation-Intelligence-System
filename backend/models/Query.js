const mongoose = require("mongoose");

const QuerySchema = new mongoose.Schema({
  message: String,
  source: String,
  category: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Query", QuerySchema);