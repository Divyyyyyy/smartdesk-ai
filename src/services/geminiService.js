const { getGeminiModel } = require("../config/gemini");

const SYSTEM_PROMPT =
  "You are a helpful customer support agent. Be concise, professional, and solution-focused.";

const getAIReply = async (messages) => {
  const model = getGeminiModel();
  const history = messages
    .map((msg) => `${msg.role === "assistant" ? "Assistant" : "User"}: ${msg.content}`)
    .join("\n");

  const prompt = `${SYSTEM_PROMPT}\n\nConversation context:\n${history}\n\nAssistant:`;
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text().trim();
};

const suggestConversationTitle = async (firstUserMessage) => {
  const model = getGeminiModel();
  const prompt = `Generate a short support ticket title (max 6 words) for this issue:\n"${firstUserMessage}"\nReturn only the title text.`;
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text().trim().replace(/^["']|["']$/g, "");
};

module.exports = { getAIReply, suggestConversationTitle };
