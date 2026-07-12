const gridStyle = (color) => ({
  backgroundImage: [
    `linear-gradient(${color} 1px, transparent 1px)`,
    `linear-gradient(90deg, ${color} 1px, transparent 1px)`,
  ].join(","),
  backgroundSize: "24px 24px",
});

const darkGridMask =
  "radial-gradient(ellipse 68% 58% at 50% 48%, #000 8%, #000 42%, transparent 78%)";

export function AuthHeroPattern() {
  return (
    <>
      {/* Blue/Purple radial glow — dark mode */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_90%_70%_at_50%_40%,rgba(138,43,226,0.2),transparent_62%)] dark:block"
      />
      {/* Edge fade — dark mode */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-black/60 via-transparent to-black/60 dark:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-linear-to-b from-black/30 via-transparent to-black/70 dark:block"
      />
      {/* Blue/Purple radial glow — light mode */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_38%,rgba(0,198,255,0.1),transparent_60%)] dark:hidden"
      />
      {/* Grid — light mode */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 dark:hidden"
        style={gridStyle("rgba(138,43,226,0.06)")}
      />
      {/* Grid — dark mode */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 hidden dark:block"
        style={{
          ...gridStyle("rgba(0,198,255,0.08)"),
          WebkitMaskImage: darkGridMask,
          maskImage: darkGridMask,
        }}
      />
    </>
  );
}
