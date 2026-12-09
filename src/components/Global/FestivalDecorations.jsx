// Locally rendered vector motifs; no external images, scripts or CSS.
function Motif({ type }) {
  switch (type) {
    case "heart":
      return (
        <path
          d="M24 41 7 24C-3 10 15 2 24 15 33 2 51 10 41 24Z"
          fill="currentColor"
          fillOpacity=".25"
        />
      );
    case "rakhi":
      return (
        <>
          <path d="M2 24h44M3 19l8 5-8 5m42-10-8 5 8 5" />
          <circle
            cx="24"
            cy="24"
            r="11"
            fill="currentColor"
            fillOpacity=".25"
          />
          <circle cx="24" cy="24" r="5" />
        </>
      );
    case "kite":
      return (
        <>
          <path d="M24 3 40 22 24 39 8 22Z M24 3v36M8 22h32M24 39q-10 5 0 12" />
          <path d="m24 44-6 2 6 3 6-3Z" fill="currentColor" />
        </>
      );
    case "splash":
      return (
        <>
          <circle
            cx="24"
            cy="24"
            r="10"
            fill="currentColor"
            fillOpacity=".25"
          />
          <path d="M24 3v8m0 26v8M3 24h8m26 0h8M9 9l6 6m18 18 6 6M39 9l-6 6M15 33l-6 6" />
          <circle cx="11" cy="30" r="2" fill="currentColor" />
          <circle cx="34" cy="12" r="3" fill="currentColor" />
        </>
      );
    case "leaves":
      return (
        <>
          <path
            d="M7 8q17 12 34 0M12 11q-6 15 8 22 2-13-8-22ZM24 15q-7 18 0 28 7-10 0-28ZM36 11q6 15-8 22-2-13 8-22Z"
            fill="currentColor"
            fillOpacity=".2"
          />
        </>
      );
    case "moon":
      return (
        <>
          <path
            d="M32 8a17 17 0 1 0 9 27A18 18 0 0 1 32 8Z"
            fill="currentColor"
            fillOpacity=".28"
          />
          <path d="m35 7 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="currentColor" />
        </>
      );
    case "modak":
      return (
        <>
          <path
            d="M24 5C22 15 9 18 9 32q0 9 15 9t15-9C39 18 26 15 24 5Z"
            fill="currentColor"
            fillOpacity=".24"
          />
          <path d="M24 10v28m-6-22q-8 15-2 22m14-22q8 15 2 22" />
        </>
      );
    case "lotus":
      return (
        <>
          <path
            d="M24 8q-14 16 0 29 14-13 0-29ZM24 37Q4 34 5 17q14 0 19 20Zm0 0q20-3 19-20-14 0-19 20Z"
            fill="currentColor"
            fillOpacity=".24"
          />
          <path d="M9 43h30" />
        </>
      );
    case "diya":
      return (
        <>
          <path
            d="M5 28h38Q40 42 24 42T5 28Z"
            fill="currentColor"
            fillOpacity=".22"
          />
          <path
            d="M24 4c-2 8-9 11-7 17a7 7 0 0 0 14 0c1-5-3-11-7-17Z"
            fill="currentColor"
          />
          <path d="M11 33h26" />
        </>
      );
    case "snow":
      return (
        <>
          <path d="M24 4v40M7 14l34 20M7 34l34-20M19 9l5 5 5-5m-10 30 5-5 5 5M9 20l7-2-2-7m25 17-7 2 2 7M9 28l7 2-2 7m25-17-7-2 2-7" />
        </>
      );
    case "firework":
      return (
        <>
          <path d="M24 4v10m0 20v10M4 24h10m20 0h10M10 10l8 8m12 12 8 8M38 10l-8 8M18 30l-8 8" />
          <path d="m24 17 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="currentColor" />
        </>
      );
    default:
      return (
        <>
          <path
            d="m7 13 9 8 8-14 8 14 9-8-5 24H12Z"
            fill="currentColor"
            fillOpacity=".2"
          />
          <path d="M12 32h24" />
        </>
      );
  }
}
export function FestivalIcon({ motif, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <Motif type={motif} />
    </svg>
  );
}
export default function FestivalDecorations({ motif }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden text-light-gold"
    >
      <div className="absolute -left-3 top-1/2 -translate-y-1/2 opacity-20 sm:left-3">
        <FestivalIcon
          motif={motif}
          className="size-16 -rotate-12 motion-safe:transition-transform motion-safe:duration-500 group-hover:-rotate-6"
        />
      </div>
      <div className="absolute left-20 top-0 hidden opacity-35 md:block">
        <FestivalIcon motif={motif} className="size-6 rotate-12" />
      </div>
      <div className="absolute right-20 top-0 hidden opacity-35 md:block">
        <FestivalIcon motif={motif} className="size-6 -rotate-12" />
      </div>
      <div className="absolute -right-3 top-1/2 -translate-y-1/2 opacity-20 sm:right-3">
        <FestivalIcon
          motif={motif}
          className="size-16 rotate-12 motion-safe:transition-transform motion-safe:duration-500 group-hover:rotate-6"
        />
      </div>
      <span className="absolute left-[18%] top-2 size-1 rotate-45 bg-luxury-gold opacity-60" />
      <span className="absolute right-[18%] bottom-2 size-1 rotate-45 bg-luxury-gold opacity-60" />
    </div>
  );
}
