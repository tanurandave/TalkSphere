import { APP_NAME } from "../AppLogo";
import { AuthHeroPattern } from "./AuthHeroPattern";
import { AppLogo } from "../AppLogo";

const heroPanelClassName = [
  "relative flex min-h-[min(320px,42vh)] shrink-0 flex-col overflow-hidden",
  // Blue/Purple gradient background
  "bg-gradient-to-br from-[#E8F8FF] via-[#F3E8FF] to-[#EAE8FF]",
  "dark:from-[#001730] dark:via-[#1A0B2E] dark:to-[#0A102E]",
  "md:w-[44%] md:max-w-xl md:border-r md:border-black/10 dark:md:border-white/10",
  "lg:w-[42%] lg:max-w-none",
].join(" ");

export function AuthHeroPanel() {
  return (
    <section className={heroPanelClassName}>
      <AuthHeroPattern />

      <div className="relative z-1 flex flex-1 flex-col px-6 pb-6 pt-8 md:px-8 md:pb-8 md:pt-10">
        {/* Brand header */}
        <div className="text-center md:text-left">
          <div className="mb-4 flex items-center justify-center gap-3 md:justify-start">
            <AppLogo size={40} className="rounded-xl shadow-lg shadow-purple-500/30" alt="" />
            <p className="bg-gradient-to-r from-[#00C6FF] to-[#8A2BE2] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
              {APP_NAME}
            </p>
          </div>

          <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-purple-600/70 dark:text-purple-400/70">
            Secure gateway
          </p>
          <h2 className="text-balance text-[1.15rem] font-bold leading-snug tracking-tight text-zinc-800 dark:text-white sm:text-[1.25rem]">
            Real-time conversations,{" "}
            <span className="bg-gradient-to-r from-[#00C6FF] to-[#8A2BE2] bg-clip-text text-transparent">
              reimagined.
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-[22rem] text-pretty text-[12px] leading-relaxed text-zinc-600 dark:text-zinc-400 md:mx-0 md:max-w-none">
            Chat, share photos &amp; videos — all in real time. Sign in on the right to continue.
          </p>
        </div>

        {/* Feature pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
          {["⚡ Real-time", "🔒 Encrypted", "🌐 Online presence", "🖼️ Media sharing"].map(
            (pill) => (
              <span
                key={pill}
                className="rounded-full border border-purple-300/60 bg-white/70 px-3 py-1 text-[11px] font-medium text-purple-700 backdrop-blur-sm dark:border-purple-500/30 dark:bg-purple-900/20 dark:text-purple-300"
              >
                {pill}
              </span>
            ),
          )}
        </div>

        {/* Floating illustration — big speech bubble graphic */}
        <div className="flex flex-1 items-center justify-center py-6 md:py-4">
          <svg
            viewBox="0 0 200 160"
            className="h-auto max-h-44 w-full max-w-[13rem] animate-[auth-float-y_4.5s_ease-in-out_infinite] motion-reduce:animate-none select-none sm:max-w-[15rem]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <defs>
              <linearGradient id="bubble-grad" x1="0" y1="0" x2="200" y2="160" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00C6FF" />
                <stop offset="100%" stopColor="#8A2BE2" />
              </linearGradient>
            </defs>
            {/* Background large bubble shadow/glow */}
            <rect x="10" y="20" width="140" height="90" rx="22" fill="url(#bubble-grad)" opacity="0.15" />
            {/* Main white bubble */}
            <rect x="18" y="12" width="140" height="88" rx="20" fill="white" className="dark:fill-zinc-800" />
            <path d="M50 100 L38 116 L62 100Z" fill="white" className="dark:fill-zinc-800" />
            {/* Cyan/Purple accent lines */}
            <rect x="36" y="32" width="80" height="6" rx="3" fill="url(#bubble-grad)" opacity="0.7" />
            <rect x="36" y="46" width="60" height="6" rx="3" fill="url(#bubble-grad)" opacity="0.4" />
            <rect x="36" y="60" width="70" height="6" rx="3" fill="url(#bubble-grad)" opacity="0.3" />
            {/* Small reply bubble */}
            <rect x="70" y="94" width="110" height="52" rx="16" fill="url(#bubble-grad)" opacity="0.9" />
            <path d="M130 94 L142 80 L118 94Z" fill="url(#bubble-grad)" opacity="0.9" />
            <rect x="86" y="110" width="78" height="5" rx="2.5" fill="white" opacity="0.9" />
            <rect x="86" y="122" width="56" height="5" rx="2.5" fill="white" opacity="0.6" />
          </svg>
        </div>

        <p className="text-center font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-purple-500/60 dark:text-purple-400/50 md:text-left">
          End-to-end session · Encrypted in transit
        </p>
      </div>
    </section>
  );
}
