import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

const Chat = ({
  title,
  messages,
  input,
  onInputChange,
  onSendMessage,
  sending,
  disabled,
}) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <section className="flex h-full flex-1 flex-col bg-zinc-950">
      <div className="border-b border-zinc-800 px-4 py-3 sm:px-6">
        <h3 className="truncate text-base font-semibold text-zinc-100 sm:text-lg">
          {title || "Support Chat"}
        </h3>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-3 py-4 sm:px-6">
        {messages.length === 0 ? (
          <p className="text-center text-sm text-zinc-400">
            Start the conversation by sending your first message.
          </p>
        ) : (
          messages.map((msg, index) => (
            <MessageBubble
              key={`${msg.role}-${index}`}
              role={msg.role}
              content={msg.content}
              timestamp={msg.timestamp}
            />
          ))
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={onSendMessage}
        className="border-t border-zinc-800 p-3 sm:p-4"
      >
        <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(event) => onInputChange(event.target.value)}
            placeholder="Type your message..."
            className="flex-1 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-400 focus:border-blue-500 sm:text-base"
            disabled={disabled || sending}
          />
          <button
            type="submit"
            disabled={disabled || sending || !input.trim()}
            className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 hover:bg-blue-500 sm:text-base"
          >
            {sending ? "Sending..." : "Send"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default Chat;
