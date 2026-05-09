const MessageBubble = ({ role, content, timestamp }) => {
  const isUser = role === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2 shadow-md sm:max-w-[70%] ${
          isUser
            ? "bg-blue-600 text-white rounded-br-sm"
            : "bg-zinc-700 text-zinc-100 rounded-bl-sm"
        }`}
      >
        <p className="whitespace-pre-wrap break-words text-sm sm:text-base">{content}</p>
        {timestamp ? (
          <p className="mt-1 text-right text-[10px] opacity-75 sm:text-xs">
            {new Date(timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        ) : null}
      </div>
    </div>
  );
};

export default MessageBubble;
