const { body } = require("express-validator");

const registerValidator = [
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("email").isEmail().withMessage("Please provide a valid email."),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters."),
];

const loginValidator = [
  body("email").isEmail().withMessage("Please provide a valid email."),
  body("password").notEmpty().withMessage("Password is required."),
];

const refreshValidator = [
  body("refreshToken").notEmpty().withMessage("refreshToken is required."),
];

const createConversationValidator = [
  body("title")
    .optional()
    .isString()
    .isLength({ min: 2, max: 120 })
    .withMessage("Title must be between 2 and 120 characters."),
];

const sendMessageValidator = [
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required.")
    .isLength({ max: 2000 })
    .withMessage("Message cannot exceed 2000 characters."),
];

module.exports = {
  registerValidator,
  loginValidator,
  refreshValidator,
  createConversationValidator,
  sendMessageValidator,
};
