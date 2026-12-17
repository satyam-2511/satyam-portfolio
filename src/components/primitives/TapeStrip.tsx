interface TapeStripProps {
  variant?: "masking" | "kraft" | "black" | "clear";
  className?: string;
  orientation?: "horizontal" | "vertical";
  alt?: string;
}

const TAPE_STYLES: Record<
  NonNullable<TapeStripProps["variant"]>,
  { fill: string; highlight: string; edge: string; opacity: number }
> = {
  masking: {
    fill: "#DCCB9E",
    highlight: "#EFE4BE",
    edge: "#C2AE79",
    opacity: 0.94,
  },
  kraft: {
    fill: "#CE9E68",
    highlight: "#DFB887",
    edge: "#B3824C",
    opacity: 0.96,
  },
  black: {
    fill: "#26282A",
    highlight: "#3D4044",
    edge: "#161718",
    opacity: 0.95,
  },
  clear: {
    fill: "rgba(244, 248, 240, 0.42)",
    highlight: "rgba(255, 255, 255, 0.58)",
    edge: "rgba(210, 224, 200, 0.45)",
    opacity: 0.85,
  },
};

export function TapeStrip({
  variant = "masking",
  className = "",
  orientation = "horizontal",
  alt = "",
}: TapeStripProps) {
  const palette = TAPE_STYLES[variant];
  const isVertical = orientation === "vertical";

  return (
    <svg
      viewBox={isVertical ? "0 0 68 200" : "0 0 200 68"}
      className={`pointer-events-none select-none drop-shadow-[0_3px_4px_rgba(0,0,0,0.22)] ${className}`}
      aria-hidden={alt === "" ? "true" : undefined}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      preserveAspectRatio="none"
    >
      {isVertical ? (
        <g opacity={palette.opacity}>
          <path
            d="M4,2 L12,5 L22,2 L34,6 L47,2 L58,5 L65,2 L63,197 L53,194 L42,198 L29,194 L18,198 L7,194 L3,198 Z"
            fill={palette.fill}
            stroke={palette.edge}
            strokeWidth="0.8"
          />
          <path
            d="M10,20 L56,22 L54,96 L12,92 Z"
            fill={palette.highlight}
            opacity="0.34"
          />
          <path
            d="M8,118 L58,125 L34,132 L9,138 Z"
            fill={palette.edge}
            opacity="0.28"
          />
        </g>
      ) : (
        <g opacity={palette.opacity}>
          <path
            d="M2,5 L5,15 L2,27 L6,40 L2,53 L5,64 L196,63 L193,52 L198,40 L194,27 L198,15 L194,4 Z"
            fill={palette.fill}
            stroke={palette.edge}
            strokeWidth="0.8"
          />
          <path
            d="M18,10 L110,12 L106,48 L22,44 Z"
            fill={palette.highlight}
            opacity="0.32"
          />
          <path
            d="M128,8 L142,58 L148,34 L162,10 Z"
            fill={palette.edge}
            opacity="0.25"
          />
        </g>
      )}
    </svg>
  );
}

export function PaperClipSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 130"
      className={`pointer-events-none select-none drop-shadow-[0.24vw_0.62vw_0.02vw_rgba(0,0,0,0.34)] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M18 38 L88 18 L96 86 L24 106 Z"
        fill="#1E2022"
        stroke="#0F1012"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M28 52 L10 68 L14 82 L38 72 M46 98 L30 118 L44 122 L62 94"
        fill="none"
        stroke="#D9DCE0"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 50 L12 66 M48 96 L32 116"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
