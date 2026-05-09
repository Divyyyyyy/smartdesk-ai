import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

const authHeaders = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const registerUser = async (payload) => {
  const { data } = await api.post("/api/auth/register", payload);
  return data;
};

export const loginUser = async (payload) => {
  const { data } = await api.post("/api/auth/login", payload);
  return data;
};

export const createConversation = async (token, payload = {}) => {
  const { data } = await api.post(
    "/api/conversations/new",
    payload,
    authHeaders(token)
  );
  return data;
};

export const getAllConversations = async (token) => {
  const { data } = await api.get("/api/conversations/all", authHeaders(token));
  return data;
};

export const getConversationHistory = async (token, conversationId) => {
  const { data } = await api.get(
    `/api/conversations/${conversationId}/history`,
    authHeaders(token)
  );
  return data;
};

export const sendMessageToConversation = async (token, conversationId, message) => {
  const { data } = await api.post(
    `/api/conversations/${conversationId}/message`,
    { message },
    authHeaders(token)
  );
  return data;
};

export default api;