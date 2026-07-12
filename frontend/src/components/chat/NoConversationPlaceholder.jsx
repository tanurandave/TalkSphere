import { MessageCircleIcon } from "lucide-react";
import { APP_NAME, AppLogo } from "../AppLogo";

export function NoConversationPlaceholder() {
  return (
    <div className="flex min-h-48 flex-1 flex-col items-center justify-center gap-5 px-4 py-12 text-center sm:gap-6 sm:px-8 sm:py-16">
      {/* Stacked logo + icon with blue/purple glow */}
      <div className="relative" aria-hidden>
        <div className="absolute -inset-4 rounded-full bg-accent/15 blur-2xl" />
        <div className="relative flex size-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#00C6FF] to-[#8A2BE2] shadow-xl shadow-purple-500/30">
          <MessageCircleIcon className="size-12 text-white" strokeWidth={1.5} />
        </div>
      </div>

      <div className="max-w-76 space-y-2">
        <h2 className="text-[17px] font-bold tracking-tight sm:text-[18px]">
          Welcome to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C6FF] to-[#8A2BE2]">{APP_NAME}</span>
        </h2>
        <p className="text-[13px] leading-relaxed text-muted">
          Pick a conversation from the left to start messaging — or open the People tab to find someone new.
        </p>
      </div>

      {/* Subtle feature badges */}
      <div className="flex flex-wrap justify-center gap-2">
        {["⚡ Instant", "🟢 Live presence", "🖼️ Media"].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-accent/25 bg-accent/8 px-3 py-1 text-[11px] font-medium text-accent"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
