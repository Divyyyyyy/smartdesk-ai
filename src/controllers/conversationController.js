const { validationResult } = require("express-validator");
const Conversation = require("../models/Conversation");
const { getAIReply, suggestConversationTitle } = require("../services/geminiService");

const createConversation = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const conversation = await Conversation.create({
      userId: req.user.id,
      title: req.body.title || "New Support Session",
      messages: [],
    });

    return res.status(201).json({
      message: "Conversation created successfully.",
      conversation,
    });
  } catch (error) {
    return next(error);
  }
};

const sendMessage = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const conversation = await Conversation.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found." });
    }

    conversation.messages.push({
      role: "user",
      content: req.body.message,
      timestamp: new Date(),
    });

    if (
      (conversation.title === "New Support Session" || !conversation.title) &&
      conversation.messages.length === 1
    ) {
      try {
        conversation.title = await suggestConversationTitle(req.body.message);
      } catch (error) {
        conversation.title = "Support Request";
      }
    }

    const context = conversation.messages.slice(-10);
    const aiReply = await getAIReply(context);

    conversation.messages.push({
      role: "assistant",
      content: aiReply,
      timestamp: new Date(),
    });

    await conversation.save();

    return res.status(200).json({
      message: "Reply generated successfully.",
      reply: aiReply,
      conversationId: conversation._id,
      title: conversation.title,
    });
  } catch (error) {
    return next(error);
  }
};

const getHistory = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found." });
    }

    return res.status(200).json({
      conversationId: conversation._id,
      title: conversation.title,
      messages: conversation.messages,
      createdAt: conversation.createdAt,
    });
  } catch (error) {
    return next(error);
  }
};

const getAllConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      count: conversations.length,
      conversations: conversations.map((conversation) => ({
        id: conversation._id,
        title: conversation.title,
        createdAt: conversation.createdAt,
        messageCount: conversation.messages.length,
      })),
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createConversation,
  sendMessage,
  getHistory,
  getAllConversations,
};
