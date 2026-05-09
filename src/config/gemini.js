const { GoogleGenerativeAI } = require("@google/generative-ai");

let modelInstance = null;

const getGeminiModel = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing in your .env file.");
  }

  if (!modelInstance) {
    const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // Updated to 'gemini-1.5-flash-latest' to fix the v1beta 404 error
    // Replace the model line in your gemini.js file
modelInstance = client.getGenerativeModel({ model: "gemini-3.1-flash-lite" });
  }

  return modelInstance;
};

module.exports = { getGeminiModel };