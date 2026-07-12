/**
 * TypingIndicator
 * ---------------
 * An iMessage-style "typing" bubble with a polished, premium look:
 *
 *  • Slides up + fades in when it first appears
 *  • Glass-tinted surface (frosted glass) matching incoming messages
 *  • Three squish-bounce dots with gradient colour
 *  • A realistic SVG "tail" at the bottom-left, matching MessageBubble
 */
export function TypingIndicator() {
  return (
    <div
      className="flex w-full items-end justify-start gap-2 animate-typing-bubble-in mb-2"
      aria-label="Peer is typing"
      aria-live="polite"
    >
      {/* ── Bubble ─────────────────────────────────────────────────────── */}
      <div className="relative">
        {/* Main frosted glass bubble */}
        <div
          className="relative rounded-2xl rounded-bl-sm px-4 py-[14px] shadow-sm bg-white/70 backdrop-blur-md dark:bg-[#1C1C1E]/70 border border-black/5 dark:border-white/10"
        >
          {/* Dots row */}
          <div className="flex items-center gap-[6px] relative z-10">
            {[0, 180, 360].map((delay) => (
              <span
                key={delay}
                className="block rounded-full animate-typing-dot"
                style={{
                  width: "8px",
                  height: "8px",
                  animationDelay: `${delay}ms`,
                  /* Gradient matching the blue/purple brand */
                  background:
                    "radial-gradient(circle at 35% 35%, #00C6FF 0%, #8A2BE2 100%)",
                  boxShadow: "0 1px 3px rgba(138,43,226,0.3)",
                }}
                aria-hidden
              />
            ))}
          </div>
        </div>

        {/* ── Realistic iMessage SVG Tail ─────────────── */}
        <div
          aria-hidden
          className="absolute bottom-0 -left-1.5 w-4 h-4"
        >
          <svg viewBox="0 0 16 16" className="w-full h-full fill-white/70 dark:fill-[#1C1C1E]/70 backdrop-blur-md">
            <path d="M16,16 C16,16 10,16 6,16 C0,16 0,6 0,6 C0,16 10,12 16,16 Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
