import React from "react";

/* Hand-drawn paint stroke dividers — 3 organic variants. */
export function PaintStroke({
  variant = 1,
  color = "#F5DCC8",
  className = "",
  flip = false,
}: {
  variant?: 1 | 2 | 3;
  color?: string;
  className?: string;
  flip?: boolean;
}) {
  const transform = flip ? "scale(-1, 1)" : undefined;

  if (variant === 1) {
    return (
      <svg
        className={className}
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        style={{ transform }}
      >
        <path
          d="M20,32 C140,12 260,46 380,28 C500,12 620,40 740,30 C860,22 980,42 1100,26 C1140,21 1170,28 1180,30"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M40,38 C160,22 280,50 400,34 C520,20 640,46 760,36 C880,28 1000,46 1120,32"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.45"
        />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg
        className={className}
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        style={{ transform }}
      >
        <path
          d="M10,30 C120,40 250,18 360,32 C480,46 600,18 720,30 C840,42 960,20 1080,32 C1140,38 1170,30 1190,28"
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M60,42 C180,30 300,40 420,28 C540,18 660,40 780,30"
          fill="none"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>
    );
  }
  return (
    <svg
      className={className}
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={{ transform }}
    >
      <path
        d="M0,34 C100,18 200,46 320,30 C460,12 580,44 700,32 C830,20 950,40 1070,30 C1140,24 1180,30 1200,30"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M120,44 C240,32 360,46 480,34 C620,20 740,42 860,32"
        fill="none"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

/* Cluster of paint-palette dots near headings. */
export function ColorDots({
  className = "",
  variant = "warm",
}: {
  className?: string;
  variant?: "warm" | "cool" | "mixed";
}) {
  const palettes = {
    warm: ["#F5DCC8", "#D4926B", "#C5D4B8", "#F5E6A3"],
    cool: ["#B8CDE0", "#2E5E8C", "#C5D4B8", "#F5DCC8"],
    mixed: ["#F5DCC8", "#B8CDE0", "#C5D4B8", "#D4926B", "#2E5E8C"],
  };
  const colors = palettes[variant];
  return (
    <span
      className={`inline-block ${className}`}
      aria-hidden="true"
      style={{ position: "relative", width: 64, height: 18 }}
    >
      {colors.map((c, i) => {
        const sizes = [10, 13, 9, 11, 8];
        const lefts = [0, 9, 22, 33, 47];
        const tops = [4, 0, 6, 2, 5];
        const opacities = [0.9, 0.85, 0.95, 0.8, 0.9];
        return (
          <span
            key={i}
            style={{
              position: "absolute",
              left: lefts[i],
              top: tops[i],
              width: sizes[i],
              height: sizes[i],
              borderRadius: "50%",
              background: c,
              opacity: opacities[i],
              boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            }}
          />
        );
      })}
    </span>
  );
}

/* Minimal arched blue door — line-art motif. */
export function BlueDoor({
  className = "",
  width = 44,
  color = "#2E5E8C",
  accent = "#D4926B",
}: {
  className?: string;
  width?: number;
  color?: string;
  accent?: string;
}) {
  return (
    <svg
      className={className}
      width={width}
      height={width * 1.5}
      viewBox="0 0 60 90"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Door frame — arch on top */}
      <path
        d="M8 86 L8 30 C8 16 18 6 30 6 C42 6 52 16 52 30 L52 86 Z"
        stroke={color}
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="rgba(46,94,140,0.06)"
      />
      {/* Inner panel divisions */}
      <path
        d="M30 8 L30 86"
        stroke={color}
        strokeWidth="1"
        opacity="0.55"
      />
      <path
        d="M14 50 L46 50"
        stroke={color}
        strokeWidth="1"
        opacity="0.45"
      />
      <path
        d="M14 36 L46 36"
        stroke={color}
        strokeWidth="1"
        opacity="0.35"
      />
      {/* Door knob */}
      <circle cx="42" cy="58" r="1.6" fill={accent} />
      {/* Doorstep */}
      <path
        d="M4 86 L56 86"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Decorative photo placeholder — gallery framed, watercolor wash, watermark label. */
export function PhotoPlaceholder({
  label,
  variant = "peach",
  aspect = "4 / 3",
  className = "",
  filename,
}: {
  label: string;
  variant?: "peach" | "blue" | "sage" | "warm" | "mixed";
  aspect?: string;
  className?: string;
  filename?: string;
}) {
  return (
    <div className={`gallery-frame ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-[3px] placeholder-${variant}`}
        style={{ aspectRatio: aspect }}
        data-image={filename}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="placeholder-label">{label}</span>
        </div>
      </div>
    </div>
  );
}
