import { useEffect } from "react";
import useScrollToBottom from "../../hooks/useScrollToBottom";
import { useChatStore } from "../../store/useChatStore";
import { MessageBubble } from "./MessageBubble";
import { NoConversationPlaceholder } from "./NoConversationPlaceholder";
import { TypingIndicator } from "./TypingIndicator";
import { useSelectedConversation } from "../../hooks/useSelectedConversation";

export function MessageList() {
  const { activeConversation, activeConversationId } = useSelectedConversation();

  const subscribeToTyping = useChatStore((state) => state.subscribeToTyping);
  const unsubscribeFromTyping = useChatStore((state) => state.unsubscribeFromTyping);
  const typingUsers = useChatStore((state) => state.typingUsers);

  const isPeerTyping = typingUsers.size > 0;

  // Subscribe to typing events whenever the open conversation changes
  useEffect(() => {
    if (!activeConversationId) {
      unsubscribeFromTyping();
      return;
    }
    subscribeToTyping(activeConversationId);
    return () => unsubscribeFromTyping();
  }, [activeConversationId, subscribeToTyping, unsubscribeFromTyping]);

  const lastMessageId = activeConversation?.messages.at(-1)?.id;
  // Also scroll when the typing bubble appears / disappears
  const messagesScrollRef = useScrollToBottom(activeConversationId, `${lastMessageId}-${isPeerTyping}`);

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      {activeConversation ? (
        <div
          ref={messagesScrollRef}
          className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-2 py-3 sm:px-3 sm:py-4"
        >
          <p className="mb-3 text-center text-[11px] font-medium uppercase tracking-wide text-muted">
            Today
          </p>
          {activeConversation.messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {/* Typing indicator — shown below the last message, left-aligned like a received message */}
          {isPeerTyping ? <TypingIndicator /> : null}
        </div>
      ) : (
        <NoConversationPlaceholder />
      )}
    </div>
  );
}

