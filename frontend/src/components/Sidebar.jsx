const Sidebar = ({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  loading,
}) => {
  return (
    <aside className="flex h-full w-full flex-col border-b border-zinc-800 bg-zinc-900 md:w-80 md:border-b-0 md:border-r">
      <div className="flex items-center justify-between border-b border-zinc-800 p-4">
        <h2 className="text-lg font-semibold text-zinc-100">SmartDesk AI</h2>
        <button
          onClick={onNewConversation}
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-500"
        >
          + New
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <p className="p-4 text-sm text-zinc-400">Loading conversations...</p>
        ) : conversations.length === 0 ? (
          <p className="p-4 text-sm text-zinc-400">No conversations yet.</p>
        ) : (
          conversations.map((conversation) => {
            const isActive = conversation.id === activeConversationId;
            return (
              <button
                key={conversation.id}
                onClick={() => onSelectConversation(conversation.id)}
                className={`w-full border-b border-zinc-800 px-4 py-3 text-left transition ${
                  isActive ? "bg-zinc-800" : "hover:bg-zinc-800/70"
                }`}
              >
                <p className="truncate text-sm font-medium text-zinc-200">
                  {conversation.title || "Untitled"}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {conversation.messageCount} messages
                </p>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
