const express = require("express");
const authMiddleware = require("../middleware/auth");
const {
  createConversation,
  sendMessage,
  getHistory,
  getAllConversations,
} = require("../controllers/conversationController");
const {
  createConversationValidator,
  sendMessageValidator,
} = require("../utils/validators");

const router = express.Router();

router.use(authMiddleware);

router.post("/new", createConversationValidator, createConversation);
router.post("/:id/message", sendMessageValidator, sendMessage);
router.get("/:id/history", getHistory);
router.get("/all", getAllConversations);

module.exports = router;
