import { withTransform } from "../../lib/imagekit";
import { MessageVideo } from "./MessageVideo";

// Compress + size images for the bubble (q-auto works for images; f-auto picks WebP/AVIF).
const IMAGE_TRANSFORM = "q-auto,w-640,f-auto";

export function MessageBubble({ message }) {
  const isOwnMessage = message.role === "me";
  const hasImage = Boolean(message.imageUrl);
  const hasVideo = Boolean(message.videoUrl);

  return (
    <div className={`flex w-full ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`relative max-w-[min(90%,28rem)] rounded-2xl px-3.5 py-2.5 text-[15px] leading-snug sm:max-w-[min(75%,28rem)] sm:px-4 shadow-sm ${
          isOwnMessage
            ? "rounded-br-sm bg-gradient-to-br from-[#00C6FF] to-[#8A2BE2] text-white shadow-purple-500/20"
            : "rounded-bl-sm bg-white/70 backdrop-blur-md dark:bg-[#1C1C1E]/70 text-zinc-900 dark:text-zinc-100 border border-black/5 dark:border-white/10"
        }`}
      >
        {/* iMessage Tail (Realistic) */}
        <div
          aria-hidden
          className={`absolute bottom-0 w-4 h-4 ${
            isOwnMessage
              ? "-right-1.5"
              : "-left-1.5"
          }`}
        >
          {isOwnMessage ? (
            <svg viewBox="0 0 16 16" className="w-full h-full fill-[#8A2BE2]">
              <path d="M0,16 C0,16 6,16 10,16 C16,16 16,6 16,6 C16,16 6,12 0,16 Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="w-full h-full fill-white/70 dark:fill-[#1C1C1E]/70 backdrop-blur-md">
              <path d="M16,16 C16,16 10,16 6,16 C0,16 0,6 0,6 C0,16 10,12 16,16 Z" />
            </svg>
          )}
        </div>

        {hasImage ? (
          <img
            src={withTransform(message.imageUrl, IMAGE_TRANSFORM)}
            alt=""
            className="mb-1.5 max-h-40 max-w-full rounded-lg object-cover sm:max-h-52 sm:rounded-xl shadow-sm"
          />
        ) : null}
        {hasVideo ? <MessageVideo src={message.videoUrl} /> : null}
        {message.text ? (
          <p className="whitespace-pre-wrap break-words relative z-10">{message.text}</p>
        ) : null}
        <p
          className={`mt-1 text-[11px] tabular-nums relative z-10 ${
            isOwnMessage ? "text-white/80" : "text-muted"
          }`}
        >
          {message.time}
        </p>
      </div>
    </div>
  );
}
