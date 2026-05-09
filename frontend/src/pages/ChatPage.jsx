import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Chat from "../components/Chat";
import {
  createConversation,
  getAllConversations,
  getConversationHistory,
  sendMessageToConversation,
} from "../services/api";

const ChatPage = ({ token, onLogout }) => {
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState("");
  const [activeMessages, setActiveMessages] = useState([]);
  const [activeTitle, setActiveTitle] = useState("Support Chat");
  const [input, setInput] = useState("");
  const [loadingSidebar, setLoadingSidebar] = useState(false);
  const [sending, setSending] = useState(false);

  const loadConversations = async () => {
    setLoadingSidebar(true);
    try {
      const response = await getAllConversations(token);
      const list = response.conversations || [];
      setConversations(list);
      if (!activeConversationId && list.length > 0) {
        setActiveConversationId(list[0].id);
      }
    } finally {
      setLoadingSidebar(false);
    }
  };

  useEffect(() => {
    loadConversations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!activeConversationId) {
        setActiveMessages([]);
        setActiveTitle("Support Chat");
        return;
      }

      const response = await getConversationHistory(token, activeConversationId);
      setActiveMessages(response.messages || []);
      setActiveTitle(response.title || "Support Chat");
    };

    fetchHistory();
  }, [activeConversationId, token]);

  const handleCreateConversation = async () => {
    const response = await createConversation(token, {});
    const conversationId = response.conversation?._id;
    await loadConversations();
    if (conversationId) {
      setActiveConversationId(conversationId);
      setActiveMessages([]);
      setActiveTitle(response.conversation?.title || "New Support Session");
    }
  };

  const handleSendMessage = async (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    setSending(true);
    setInput("");

    try {
      let conversationId = activeConversationId;
      if (!conversationId) {
        const created = await createConversation(token, {});
        conversationId = created.conversation?._id;
        setActiveConversationId(conversationId);
      }

      setActiveMessages((prev) => [
        ...prev,
        { role: "user", content: text, timestamp: new Date().toISOString() },
      ]);

      const response = await sendMessageToConversation(token, conversationId, text);
      setActiveMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.reply,
          timestamp: new Date().toISOString(),
        },
      ]);

      if (response.title) {
        setActiveTitle(response.title);
      }

      await loadConversations();
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="flex h-screen flex-col bg-zinc-950 md:flex-row">
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-3 md:hidden">
        <p className="text-sm font-semibold text-zinc-100">SmartDesk AI</p>
        <button
          onClick={onLogout}
          className="rounded-lg border border-zinc-600 px-3 py-1 text-xs text-zinc-200"
        >
          Logout
        </button>
      </div>

      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={setActiveConversationId}
        onNewConversation={handleCreateConversation}
        loading={loadingSidebar}
      />

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="hidden items-center justify-end border-b border-zinc-800 bg-zinc-900 px-6 py-3 md:flex">
          <button
            onClick={onLogout}
            className="rounded-lg border border-zinc-600 px-3 py-1.5 text-sm text-zinc-200 hover:bg-zinc-800"
          >
            Logout
          </button>
        </div>

        <Chat
          title={activeTitle}
          messages={activeMessages}
          input={input}
          onInputChange={setInput}
          onSendMessage={handleSendMessage}
          sending={sending}
          disabled={!token}
        />
      </div>
    </main>
  );
};

export default ChatPage;
