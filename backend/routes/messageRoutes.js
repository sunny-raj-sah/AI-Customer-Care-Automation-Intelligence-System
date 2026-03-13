const express = require("express");
const router = express.Router();

const { receiveMessage,bulkMessages  } = require("../controllers/messageController");

router.post("/messages", receiveMessage);
router.post("/messages/bulk", bulkMessages);

module.exports = router;